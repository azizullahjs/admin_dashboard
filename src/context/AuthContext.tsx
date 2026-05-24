import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, NotificationSettings, Theme } from '../types';
import { getSupabase, getSavedSupabaseConfig, disconnectSupabase } from '../supabase';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  theme: Theme;
  notificationSettings: NotificationSettings;
  supabaseActive: boolean;
  supabaseUrl: string;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateProfile: (details: Partial<User>) => Promise<boolean>;
  toggleTheme: () => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  reconnectSupabase: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  emailAlerts: true,
  pushNotifications: false,
  marketingEmails: false,
  weeklyDigest: true,
};

// Default users for mock login
const DEFAULT_USERS = [
  {
    id: '1',
    name: 'Jane Doe',
    email: 'admin@dashboard.com',
    password: 'password123',
    role: 'Administrator',
    phone: '+1 (555) 019-2834',
    website: 'https://janesportfolio.dev',
    bio: 'Senior UX designer and developer focused on modern web ecosystems and accessible interfaces.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [theme, setTheme] = useState<Theme>('light');
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(DEFAULT_NOTIFICATIONS);
  const [supabaseActive, setSupabaseActive] = useState<boolean>(false);
  const [supabaseUrl, setSupabaseUrl] = useState<string>('');

  // Helper: Load session from offline local storage
  const initializeFallbackSession = () => {
    // 1. Setup registered users list in local storage if empty
    const storedUsers = localStorage.getItem('saas_registered_users');
    if (!storedUsers) {
      localStorage.setItem('saas_registered_users', JSON.stringify(DEFAULT_USERS));
    }

    // 2. Load active session
    const sessionUser = localStorage.getItem('saas_active_user');
    if (sessionUser) {
      try {
        const parsedUser = JSON.parse(sessionUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (e) {
        localStorage.removeItem('saas_active_user');
      }
    }
  };

  // Helper: Fetch profiles from Supabase database with error handling
  const fetchSupabaseProfile = async (id: string, email: string): Promise<User> => {
    const sb = getSupabase();
    if (!sb) {
      return { id, name: 'Admin User', email, role: 'Administrator', phone: '', website: '', bio: '', avatar: '' };
    }
    try {
      // Query the profiles table (may fail if SQL schema is missing or not run yet)
      const { data, error } = await sb.from('profiles').select('*').eq('id', id).maybeSingle();
      
      if (error) {
        console.warn('Profiles table missing or inaccessible on Supabase database. Run SQL migration script details in settings tab.', error);
        // Fallback profile details if table isn't created in user's schema yet
        return {
          id,
          name: email.split('@')[0],
          email,
          role: 'Administrator',
          phone: '',
          website: '',
          bio: 'Database link established. Note: Profiles database table is currently missing. Please run the SQL setup query available under Settings inside your Supabase dashboard.',
          avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
        };
      }

      if (data) {
        return {
          id: data.id,
          name: data.name || email.split('@')[0],
          email: data.email || email,
          role: data.role || 'Administrator',
          phone: data.phone || '',
          website: data.website || '',
          bio: data.bio || '',
          avatar: data.avatar || '',
        };
      } else {
        // Build new profile
        const newProf = {
          id,
          name: email.split('@')[0],
          email,
          role: 'Administrator',
          avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
          phone: '',
          website: '',
          bio: 'Welcome to your synced cloud portal console workspace!'
        };
        // Attempt insert, catch silently to avoid crashing the flow if insert/posts is not permitted
        try {
          await sb.from('profiles').insert([newProf]);
        } catch (insertError) {
          console.log('Insert profile failed:', insertError);
        }
        return newProf;
      }
    } catch (e) {
      console.error('Failed fetching profiles table correctly:', e);
      return {
        id,
        name: email.split('@')[0],
        email,
        role: 'Administrator',
        phone: '',
        website: '',
        bio: 'Database linked. Run SQL setup query under Settings inside your Supabase dashboard.',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      };
    }
  };

  // Setup theme and auth initialization
  const loadSystem = async () => {
    setLoading(true);

    // 1. Initialize theme/dark mode
    const savedTheme = localStorage.getItem('saas_theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      setTheme(systemTheme);
      applyTheme(systemTheme);
    }

    // 2. Initialize notifications
    const savedNotifications = localStorage.getItem('saas_notifications');
    if (savedNotifications) {
      try {
        setNotificationSettings(JSON.parse(savedNotifications));
      } catch (e) {
        setNotificationSettings(DEFAULT_NOTIFICATIONS);
      }
    }

    // 3. Setup Supabase Client or local Sandbox
    const sb = getSupabase();
    if (sb) {
      setSupabaseActive(true);
      const conf = getSavedSupabaseConfig();
      if (conf) setSupabaseUrl(conf.url);

      try {
        const { data: { session } } = await sb.auth.getSession();
        if (session?.user) {
          const profile = await fetchSupabaseProfile(session.user.id, session.user.email || '');
          setUser(profile);
          setIsAuthenticated(true);
        } else {
          // If no active session on live Supabase, log out
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Error establishing Supabase initial state:', err);
        initializeFallbackSession();
      }
    } else {
      setSupabaseActive(false);
      setSupabaseUrl('');
      initializeFallbackSession();
    }
    setLoading(false);
  };

  useEffect(() => {
    loadSystem();

    // Subscribe to theme adjustments in real-time
    const sb = getSupabase();
    if (sb) {
      const { data: { subscription } } = sb.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const profile = await fetchSupabaseProfile(session.user.id, session.user.email || '');
          setUser(profile);
          setIsAuthenticated(true);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setIsAuthenticated(false);
        }
      });
      return () => {
        subscription.unsubscribe();
      };
    }
  }, []);

  const reconnectSupabase = () => {
    loadSystem();
  };

  const applyTheme = (t: Theme) => {
    const root = window.document.documentElement;
    if (t === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    applyTheme(nextTheme);
    localStorage.setItem('saas_theme', nextTheme);
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
    const sb = getSupabase();
    if (sb) {
      try {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) {
          return { success: false, message: error.message };
        }
        if (data.user) {
          const profile = await fetchSupabaseProfile(data.user.id, data.user.email || '');
          setUser(profile);
          setIsAuthenticated(true);
          return { success: true };
        }
        return { success: false, message: 'Authentication returned an empty response. Try again.' };
      } catch (e: any) {
        return { success: false, message: e.message || 'Supabase auth connect failed.' };
      }
    }

    // Default Sandbox Local storage path
    return new Promise((resolve) => {
      setTimeout(() => {
        const usersStr = localStorage.getItem('saas_registered_users');
        const users = usersStr ? JSON.parse(usersStr) : DEFAULT_USERS;
        
        const found = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        
        if (!found) {
          resolve({ success: false, message: 'No account found with this email address.' });
          return;
        }

        if (found.password !== password) {
          resolve({ success: false, message: 'Incorrect password. Try password123 for jane.' });
          return;
        }

        const { password: _, ...userData } = found;
        localStorage.setItem('saas_active_user', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        resolve({ success: true });
      }, 600);
    });
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; message?: string }> => {
    const sb = getSupabase();
    if (sb) {
      try {
        // Sign up user via Supabase.
        const { data, error } = await sb.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
              avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000)}?w=150&auto=format&fit=crop&q=80`
            }
          }
        });
        if (error) {
          return { success: false, message: error.message };
        }
        if (data.user) {
          // If we immediately sign in we will gain active profiles.
          // Note that some Supabase builds require email verification. We notify them, or handle auto-login if active.
          if (data.session) {
            const profile = await fetchSupabaseProfile(data.user.id, data.user.email || '');
            setUser(profile);
            setIsAuthenticated(true);
            return { success: true };
          } else {
            return { 
              success: true, 
              message: 'Check your email inbox to verify and complete Supabase account registration.' 
            };
          }
        }
        return { success: false, message: 'An unexpected error occurred during cloud sign up.' };
      } catch (e: any) {
        return { success: false, message: e.message || 'Register failed.' };
      }
    }

    // Default Sandbox Local storage path
    return new Promise((resolve) => {
      setTimeout(() => {
        const usersStr = localStorage.getItem('saas_registered_users');
        const users = usersStr ? JSON.parse(usersStr) : [...DEFAULT_USERS];

        const alreadyExists = users.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (alreadyExists) {
          resolve({ success: false, message: 'This email is already registered.' });
          return;
        }

        const newUserObj = {
          id: String(Date.now()),
          name,
          email,
          password,
          role: 'Viewer',
          phone: '',
          website: '',
          bio: '',
          avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000)}?w=150&auto=format&fit=crop&q=80`
        };

        const updatedUsers = [...users, newUserObj];
        localStorage.setItem('saas_registered_users', JSON.stringify(updatedUsers));
        resolve({ success: true });
      }, 800);
    });
  };

  const logout = () => {
    const sb = getSupabase();
    if (sb) {
      sb.auth.signOut().catch(e => console.error(e));
    }
    localStorage.removeItem('saas_active_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (details: Partial<User>): Promise<boolean> => {
    if (!user) return false;

    const sb = getSupabase();
    if (sb) {
      try {
        const { error } = await sb.from('profiles').update({
          name: details.name,
          phone: details.phone,
          website: details.website,
          bio: details.bio,
          avatar: details.avatar
        }).eq('id', user.id);

        if (error) {
          console.warn('PostgreSQL write denied. Running UI fallback state.', error);
          // If table didn't exist, we still want to store updates in UI state & localStorage to behave beautifully
        }
        
        // Update user state locally regardless to ensure zero interaction speed lag
        const updatedUser = { ...user, ...details };
        setUser(updatedUser);
        return true;
      } catch (err) {
        console.error('Supabase profile update crashed, falling back to local edit', err);
      }
    }

    // Local sandbox fallback
    const updatedUser = { ...user, ...details };
    setUser(updatedUser);
    localStorage.setItem('saas_active_user', JSON.stringify(updatedUser));

    const usersStr = localStorage.getItem('saas_registered_users');
    if (usersStr) {
      try {
        const users = JSON.parse(usersStr);
        const index = users.findIndex((u: any) => String(u.id) === String(user.id));
        if (index !== -1) {
          users[index] = { ...users[index], ...details };
          localStorage.setItem('saas_registered_users', JSON.stringify(users));
        }
      } catch (e) {
        console.error('Failed to sync registered user edits', e);
      }
    }
    return true;
  };

  const updateNotificationSettings = (settings: Partial<NotificationSettings>) => {
    const nextSettings = { ...notificationSettings, ...settings };
    setNotificationSettings(nextSettings);
    localStorage.setItem('saas_notifications', JSON.stringify(nextSettings));
    
    // Attempt syncing notifications to supabase profiles table
    const sb = getSupabase();
    if (sb && user) {
      sb.from('profiles').update({
        notification_settings: nextSettings
      }).eq('id', user.id).then(({ error }) => {
        if (error) {
          console.warn('Syncing notifications failed:', error.message);
        }
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        theme,
        notificationSettings,
        supabaseActive,
        supabaseUrl,
        login,
        register,
        logout,
        updateProfile,
        toggleTheme,
        updateNotificationSettings,
        reconnectSupabase,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
