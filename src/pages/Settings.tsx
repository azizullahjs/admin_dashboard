import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'motion/react';
import {
  Settings as SettingsIcon,
  Sun,
  Moon,
  Mail,
  User,
  Phone,
  Globe,
  Bell,
  Check,
  ShieldAlert,
  Save,
  Info,
  Camera,
  Upload,
  Link as LinkIcon,
  Database,
  Key,
  RefreshCw,
  Copy,
  CheckCheck,
  AlertCircle
} from 'lucide-react';
import { testSupabaseConnection, configureSupabase, disconnectSupabase } from '../supabase';

export const Settings: React.FC = () => {
  const {
    user,
    updateProfile,
    theme,
    toggleTheme,
    notificationSettings,
    updateNotificationSettings,
    supabaseActive,
    supabaseUrl,
    reconnectSupabase
  } = useAuth();
  
  const { showToast } = useToast();

  // Supabase Integration State
  const [supabaseEditUrl, setSupabaseEditUrl] = useState(() => localStorage.getItem('saas_supabase_url') || '');
  const [supabaseEditAnonKey, setSupabaseEditAnonKey] = useState(() => localStorage.getItem('saas_supabase_anon_key') || '');
  const [isTestingSupabase, setIsTestingSupabase] = useState(false);
  const [showSqlInstructions, setShowSqlInstructions] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleTestSupabase = async () => {
    if (!supabaseEditUrl || !supabaseEditAnonKey) {
      showToast('Please enter both Supabase URL and Anon API Key.', 'error');
      return;
    }
    setIsTestingSupabase(true);
    try {
      const res = await testSupabaseConnection(supabaseEditUrl, supabaseEditAnonKey);
      if (res.success) {
        showToast(res.message, 'success');
      } else {
        showToast(res.message, 'error');
      }
    } catch (e: any) {
      showToast(e.message || 'Verification failed. Double check your settings.', 'error');
    } finally {
      setIsTestingSupabase(false);
    }
  };

  const handleConnectSupabase = () => {
    if (!supabaseEditUrl || !supabaseEditAnonKey) {
      showToast('Please fill in both fields.', 'error');
      return;
    }
    const success = configureSupabase(supabaseEditUrl, supabaseEditAnonKey);
    if (success) {
      reconnectSupabase();
      showToast('Supabase cluster configured and initialized successfully.', 'success');
    } else {
      showToast('Invalid URL or configurations.', 'error');
    }
  };

  const handleDisconnectSupabase = () => {
    disconnectSupabase();
    setSupabaseEditUrl('');
    setSupabaseEditAnonKey('');
    reconnectSupabase();
    showToast('Reverted to default mockup sandbox mode database.', 'info');
  };

  const handleCopySql = () => {
    const sqlText = `-- Create a table for public profiles of users
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  email text,
  phone text,
  website text,
  bio text,
  avatar text,
  notification_settings jsonb default '{"emailAlerts": true, "pushNotifications": false, "marketingEmails": false, "weeklyDigest": true}'::jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
alter table public.profiles enable row level security;

-- Create policies for access control
create policy "Allow public read access" on public.profiles
  for select using (true);

create policy "Allow users to update their own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Allow users to insert their own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Create trigger which automatically maps signup to profiles table
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email, avatar)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'avatar', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80')
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();`;

    navigator.clipboard.writeText(sqlText);
    setIsCopied(true);
    showToast('SQL setup script copied to clipboard.', 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [website, setWebsite] = useState(user?.website || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Forms update handlers
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Name field cannot be blank', 'error');
      return;
    }

    setIsUpdatingProfile(true);
    try {
      const success = await updateProfile({ name, email, phone, website, bio, avatar });
      if (success) {
        showToast('Your console profile preferences have been synced.', 'success');
      } else {
        showToast('Failed to update credentials model', 'error');
      }
    } catch (err) {
      showToast('An unexpected error occurred.', 'error');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleToggleNotification = (key: keyof typeof notificationSettings) => {
    const nextVal = !notificationSettings[key];
    updateNotificationSettings({ [key]: nextVal });
    showToast(`Alert parameter "${String(key).replace(/([A-Z])/g, ' $1')}" updated.`, 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl" id="settings-page-container">
      
      {/* Settings Grid Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column Settings Selection Info */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs sticky top-20">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5 mb-2">
              <SettingsIcon className="w-4 h-4 text-zinc-500" />
              Console Preferences
            </h3>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed mb-4">
              Switch visual environments, configure credentials metadata or control email reporting delivery rates.
            </p>
            <div className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-xl flex items-start gap-2.5">
              <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-zinc-400 leading-normal">
                Changes persist automatically into mock runtime cookie registries on action response signals.
              </p>
            </div>
          </div>
        </div>

        {/* Right Settings Configuration forms */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Card A: Dark / Light visual themes selection */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white mb-2">Workspace Theme</h3>
            <p className="text-2xs text-zinc-400 mb-4">Choose your preferred visual accent environment</p>
            
            <div className="grid grid-cols-2 gap-3 select-none">
              
              {/* Light button */}
              <button
                onClick={() => theme === 'dark' && toggleTheme()}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  theme === 'light'
                    ? 'border-zinc-950 dark:border-zinc-100 bg-zinc-50/50 dark:bg-zinc-800/10 shadow-xs ring-1 ring-zinc-950 dark:ring-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-transparent'
                }`}
                id="select-theme-light"
              >
                <div className="p-2 bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200/50 dark:border-zinc-800 text-amber-500">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-250">Light Mode</h4>
                  <span className="text-[10px] text-zinc-400 font-medium">Clear white high contrast</span>
                </div>
                {theme === 'light' && (
                  <div className="ml-auto w-4.5 h-4.5 rounded-full bg-zinc-950 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-950">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </button>

              {/* Dark button */}
              <button
                onClick={() => theme === 'light' && toggleTheme()}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  theme === 'dark'
                    ? 'border-zinc-950 dark:border-zinc-100 bg-zinc-50/50 dark:bg-zinc-800/10 shadow-xs ring-1 ring-zinc-950 dark:ring-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-transparent'
                }`}
                id="select-theme-dark"
              >
                <div className="p-2 bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200/50 dark:border-zinc-800 text-indigo-400">
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-250">Dark Mode</h4>
                  <span className="text-[10px] text-zinc-400 font-medium">Eye safe cozy carbon</span>
                </div>
                {theme === 'dark' && (
                  <div className="ml-auto w-4.5 h-4.5 rounded-full bg-zinc-950 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-950">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </button>

            </div>
          </div>

          {/* Supabase Integration Configuration Card */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs space-y-5" id="supabase-settings-card">
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                  <Database className="w-4 h-4 text-[#3ECF8E]" />
                  Supabase Backend Syndicate
                </h3>
                <p className="text-2xs text-zinc-400 mt-1">Connect your workspace with live cloud authentication and real-time database syncing.</p>
              </div>
              <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] uppercase tracking-wider font-extrabold rounded-md border ${
                supabaseActive 
                  ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-250 dark:border-emerald-800/60' 
                  : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/60'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${supabaseActive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                {supabaseActive ? 'Live Supabase API' : 'Sandbox (Mock)'}
              </span>
            </div>

            {supabaseActive && (
              <div className="p-3 bg-emerald-50/45 dark:bg-emerald-950/10 border border-emerald-200/50 dark:border-emerald-900/30 rounded-xl flex items-start gap-3">
                <CheckCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-zinc-850 dark:text-emerald-100">Live Workspace Established</p>
                  <p className="text-[10px] text-zinc-400 leading-relaxed font-mono truncate max-w-lg">
                    Project Endpoint: {supabaseUrl}
                  </p>
                </div>
              </div>
            )}

            {!supabaseActive && (
              <div className="p-3 bg-amber-50/45 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/30 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-zinc-850 dark:text-amber-100">Mock Sandbox Environment</p>
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    Data will be cached locally inside memory/localStorage. Configure credentials below to enable live sync.
                  </p>
                </div>
              </div>
            )}

            {/* Inputs grid */}
            <div className="space-y-4 font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Supabase Project URL
                  </label>
                  <div className="relative">
                    <Database className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={supabaseEditUrl}
                      onChange={(e) => setSupabaseEditUrl(e.target.value)}
                      placeholder="https://your-project.supabase.co"
                      className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-9 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Supabase Anon Key
                  </label>
                  <div className="relative">
                    <Key className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={supabaseEditAnonKey}
                      onChange={(e) => setSupabaseEditAnonKey(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-9 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800/50">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTestSupabase}
                    disabled={isTestingSupabase}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-xs font-bold rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer disabled:opacity-50 transition-colors"
                  >
                    <RefreshCw className={`w-3 h-3 ${isTestingSupabase ? 'animate-spin' : ''}`} />
                    {isTestingSupabase ? 'Verifying...' : 'Test Connection'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setShowSqlInstructions(!showSqlInstructions)}
                    className="text-2xs font-bold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 border border-dashed border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 rounded-lg hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40 cursor-pointer transition-colors"
                  >
                    {showSqlInstructions ? 'Hide SQL Guide' : 'SQL Setup Scripts'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {localStorage.getItem('saas_supabase_url') && (
                    <button
                      type="button"
                      onClick={handleDisconnectSupabase}
                      className="px-3.5 py-1.5 border border-rose-200/60 dark:border-rose-900/40 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      Disconnect URL
                    </button>
                  )}
                  
                  <button
                    type="button"
                    onClick={handleConnectSupabase}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-xs"
                  >
                    <Check className="w-3 h-3" />
                    Save &amp; Bind Link
                  </button>
                </div>
              </div>

              {/* SQL setup accordion guide */}
              {showSqlInstructions && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-3 animate-fade-in" id="settings-supabase-sql-instructions">
                  <div className="flex justify-between items-center pb-2 border-b border-zinc-200/50 dark:border-zinc-800/60">
                    <span className="text-[10px] uppercase font-bold text-zinc-650 dark:text-zinc-300 flex items-center gap-1.5">
                      <SettingsIcon className="w-3.5 h-3.5 text-[#3ECF8E]" />
                      Supabase SQL Console Schema
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySql}
                      className="inline-flex items-center gap-1 px-2 py-1 text-[9px] font-bold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-md cursor-pointer text-zinc-650 dark:text-zinc-350 transition-colors"
                    >
                      {isCopied ? <CheckCheck className="w-2.5 h-2.5 text-emerald-500" /> : <Copy className="w-2.5 h-2.5" />}
                      {isCopied ? 'Copied!' : 'Copy Schema'}
                    </button>
                  </div>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-semibold">
                    This setup handles dynamic data authorization via Row Level Security (RLS) policies. Create a new query under the SQL Editor option in your Supabase dashboard, paste this script, and click "Run".
                  </p>
                  <pre className="text-[9.5px] p-3 text-zinc-600 dark:text-zinc-300 font-mono bg-white dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-850 rounded-lg overflow-x-auto max-h-48 text-left select-all">
{`-- Create public.profiles table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  email text,
  phone text,
  website text,
  bio text,
  avatar text,
  notification_settings jsonb default '{"emailAlerts": true, "pushNotifications": false}'::jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies
create policy "Public Read" on public.profiles for select using (true);
create policy "Owner Update" on public.profiles for update using (auth.uid() = id);
create policy "Owner Insert" on public.profiles for insert with check (auth.uid() = id);

-- Trigger for signups
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email, avatar)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), new.email, coalesce(new.raw_user_meta_data->>'avatar', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80'));
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users for each row execute procedure public.handle_new_user();`}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Card B: Profile Edit Form settings */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white mb-2">Account Characteristics</h3>
            <p className="text-2xs text-zinc-400 mb-5">Update details of user information inside this environment</p>
            
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              
              {/* Profile Picture (Avatar) Editor */}
              <div className="border border-zinc-100 dark:border-zinc-800/80 p-4 rounded-xl space-y-4 bg-zinc-50/20 dark:bg-zinc-900/10" id="avatar-setting-section">
                <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Profile Picture Control Panel
                </label>
                
                <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                  {/* Current Avatar Circle & Frame */}
                  <div className="relative group shrink-0" id="avatar-preview-frame">
                    <img
                      src={avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'}
                      alt="Profile preview"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover border-2 border-zinc-200 dark:border-zinc-800 shadow-xs"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 p-1 rounded-md text-[8px] font-bold">
                      <Camera className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="space-y-2 flex-1 w-full">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      Select a preset avatar, upload any picture files (PNG, JPEG, SVG) or specify a remote image URL address.
                    </p>

                    {/* Preset Avatars Grid */}
                    <div className="space-y-1.5" id="preset-avatars-grid-container">
                      <span className="block text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wide">
                        Quick Preset Selection:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', // Female tech
                          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', // Male design
                          'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80', // Male tech
                          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80', // Female minimal
                          'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80', // Cartoon tech avatar
                          'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'  // Female corporate
                        ].map((preset, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setAvatar(preset);
                              showToast(`Loaded Preset Avatar ${i + 1}`, 'info');
                            }}
                            className={`w-9 h-9 rounded-lg overflow-hidden border transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                              avatar === preset 
                                ? 'border-zinc-950 dark:border-zinc-100 ring-2 ring-zinc-950/20 dark:ring-zinc-100/20' 
                                : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                            }`}
                            id={`preset-avatar-btn-${i}`}
                          >
                            <img src={preset} alt={`Preset ${i}`} className="w-full h-full object-cover animate-fade-in" referrerPolicy="no-referrer" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* File Upload Zone & Image URL side-by-side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* File Upload / Drag-n-drop */}
                  <div className="space-y-1.5" id="upload-image-wrapper">
                    <span className="block text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wide">
                      Upload Image File
                    </span>
                    <label 
                      className="flex flex-col items-center justify-center border border-dashed border-zinc-250 dark:border-zinc-800 rounded-xl p-3 bg-zinc-50/50 dark:bg-zinc-950/20 hover:bg-zinc-100/55 dark:hover:bg-zinc-900/40 transition-colors cursor-pointer text-center group"
                      id="drag-drop-avatar-uploader"
                    >
                      <Upload className="w-4 h-4 text-zinc-400 group-hover:text-zinc-650 dark:group-hover:text-zinc-300 transition-colors mb-1" />
                      <span className="text-[10px] font-bold text-zinc-650 dark:text-zinc-300">Choose or Drop file</span>
                      <span className="text-[8px] text-zinc-400">PNG, JPG, SVG up to 2MB</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 2 * 1024 * 1024) {
                              showToast('Please upload an image smaller than 2MB', 'error');
                              return;
                            }
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              if (typeof reader.result === 'string') {
                                setAvatar(reader.result);
                                showToast('Custom profile picture uploaded successfully (stored as Base64)', 'success');
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden" 
                      />
                    </label>
                  </div>

                  {/* Remote URL Link Address */}
                  <div className="space-y-1.5 flex flex-col justify-end" id="remote-avatar-url-wrapper">
                    <span className="block text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wide">
                      Or Remote Image URL Address
                    </span>
                    <div className="relative">
                      <LinkIcon className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        value={avatar.startsWith('data:') ? '' : avatar}
                        onChange={(e) => setAvatar(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-9 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
                        id="remote-avatar-url-input"
                      />
                    </div>
                    <p className="text-[9px] text-zinc-400 italic">
                      Paste any external URL to render a custom image as your avatar.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name input */}
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
                    Profile Display Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-800 dark:text-zinc-100"
                      id="settings-name-raw"
                    />
                  </div>
                </div>

                {/* Email address */}
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
                    Authorized Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-850 dark:text-zinc-100 placeholder-zinc-400"
                      id="settings-email-raw"
                    />
                  </div>
                </div>

                {/* Mobile contact */}
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
                    Primary Phone Line
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 012-3456"
                      className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-850 dark:text-zinc-100 placeholder-zinc-400"
                      id="settings-phone-raw"
                    />
                  </div>
                </div>

                {/* Website contact value */}
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
                    Portfolio Website URL
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-850 dark:text-zinc-100 placeholder-zinc-400"
                      id="settings-website-raw"
                    />
                  </div>
                </div>
              </div>

              {/* Bio block */}
              <div>
                <label className="block text-2xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
                  About / Bio statement
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Write a brief background statement..."
                  rows={3}
                  className="w-full bg-zinc-50 focus:bg-white dark:bg-zinc-950 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-300 transition-all text-zinc-850 dark:text-zinc-100 placeholder-zinc-400"
                  id="settings-bio-raw"
                />
              </div>

              {/* Save changes CTA button */}
              <button
                type="submit"
                disabled={isUpdatingProfile}
                className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer disabled:opacity-75"
                id="settings-save-button"
              >
                {isUpdatingProfile ? (
                  <div className="w-3.5 h-3.5 border-2 border-zinc-400 border-t-zinc-950 rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save profile settings</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Card C: Notifications delivery parameters */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white mb-2 flex items-center gap-2">
              <Bell className="w-4 h-4 text-zinc-500 animate-swing" />
              Notification system parameters
            </h3>
            <p className="text-2xs text-zinc-400 mb-5">Configure which operational events trigger email alerts</p>

            <div className="space-y-3.5 select-none" id="notifications-settings-group">
              
              {/* Box A: Email check */}
              <div
                onClick={() => handleToggleNotification('emailAlerts')}
                className="flex items-center justify-between p-3.5 bg-zinc-50/50 dark:bg-zinc-955 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-xl cursor-pointer transition-all"
                id="noti-opt-email-alerts"
              >
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Email Alerts</h4>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">Receive transaction logs, security updates, and invoice receipts.</p>
                </div>
                <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${notificationSettings.emailAlerts ? 'bg-zinc-950 dark:bg-zinc-100' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white dark:bg-zinc-900 shadow-xs transition-transform ${notificationSettings.emailAlerts ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </div>

              {/* Box B: Push check */}
              <div
                onClick={() => handleToggleNotification('pushNotifications')}
                className="flex items-center justify-between p-3.5 bg-zinc-50/50 dark:bg-zinc-955 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-xl cursor-pointer transition-all"
                id="noti-opt-push"
              >
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Browser Push Notifications</h4>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">Real-time indicators flash inside active background console environments.</p>
                </div>
                <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${notificationSettings.pushNotifications ? 'bg-zinc-950 dark:bg-zinc-100' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white dark:bg-zinc-900 shadow-xs transition-transform ${notificationSettings.pushNotifications ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </div>

              {/* Box C: Marketing newsletters */}
              <div
                onClick={() => handleToggleNotification('marketingEmails')}
                className="flex items-center justify-between p-3.5 bg-zinc-50/50 dark:bg-zinc-955 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-xl cursor-pointer transition-all"
                id="noti-opt-marketing"
              >
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Marketing &amp; Sales Newsletters</h4>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">Occasional discounts, product releases and tips on optimization.</p>
                </div>
                <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${notificationSettings.marketingEmails ? 'bg-zinc-950 dark:bg-zinc-100' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white dark:bg-zinc-900 shadow-xs transition-transform ${notificationSettings.marketingEmails ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </div>

              {/* Box D: Weekly summary digests */}
              <div
                onClick={() => handleToggleNotification('weeklyDigest')}
                className="flex items-center justify-between p-3.5 bg-zinc-50/50 dark:bg-zinc-955 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-xl cursor-pointer transition-all"
                id="noti-opt-digest"
              >
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Weekly Performance Digest</h4>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">Weekly executive summary dashboard containing charts delivered to your mailbox.</p>
                </div>
                <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${notificationSettings.weeklyDigest ? 'bg-zinc-950 dark:bg-zinc-100' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white dark:bg-zinc-900 shadow-xs transition-transform ${notificationSettings.weeklyDigest ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
