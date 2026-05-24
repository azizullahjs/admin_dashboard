import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

let supabaseInstance: SupabaseClient | null = null;

/**
 * Resolves the active Supabase configurations from either:
 * 1. UI-entered local storage settings (highest priority, interactive config)
 * 2. System-provided environment variables (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)
 */
export function getSavedSupabaseConfig(): SupabaseConfig | null {
  const url = localStorage.getItem('saas_supabase_url');
  const anonKey = localStorage.getItem('saas_supabase_anon_key');

  if (url && anonKey) {
    return { url, anonKey };
  }

  const envUrl = (import.meta as any).env.VITE_SUPABASE_URL;
  const envAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

  if (envUrl && envAnonKey && envUrl !== 'undefined' && envAnonKey !== 'undefined') {
    return { url: envUrl, anonKey: envAnonKey };
  }

  return null;
}

/**
 * Initializes and retrieves the active Supabase client.
 * Returns null if Supabase has not been configured yet, causing the app to degrade gracefully to sandbox mode.
 */
export function getSupabase(): SupabaseClient | null {
  if (supabaseInstance) {
    return supabaseInstance;
  }

  const config = getSavedSupabaseConfig();
  if (!config) {
    return null;
  }

  try {
    supabaseInstance = createClient(config.url, config.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return supabaseInstance;
  } catch (error) {
    console.error('Failed to initialize Supabase client:', error);
    return null;
  }
}

/**
 * Persists user-filled credentials inside localStorage and forces a reinitialization of the client.
 */
export function configureSupabase(url: string, anonKey: string): boolean {
  if (!url || !anonKey) {
    return false;
  }
  
  try {
    // Validate simple URL format
    new URL(url);
    localStorage.setItem('saas_supabase_url', url);
    localStorage.setItem('saas_supabase_anon_key', anonKey);
    
    // Clear the active instance to trigger fresh initialization on next call
    supabaseInstance = null;
    const client = getSupabase();
    return !!client;
  } catch (e) {
    console.error('Invalid URL formatting provided:', e);
    return false;
  }
}

/**
 * Clears custom credentials, reverting back to env configurations or default Sandbox Mock Mode.
 */
export function disconnectSupabase(): void {
  localStorage.removeItem('saas_supabase_url');
  localStorage.removeItem('saas_supabase_anon_key');
  supabaseInstance = null;
}

/**
 * Checks if the configured keys can query auth/users or work.
 * Helps verify if the supplied credentials actually work.
 */
export async function testSupabaseConnection(url: string, anonKey: string): Promise<{ success: boolean; message: string }> {
  try {
    new URL(url);
    const tempClient = createClient(url, anonKey);
    // Simple light request to check if keys are responding correctly
    const { error } = await tempClient.from('profiles').select('id').limit(1);
    
    // We expect postgrest queries to return a schema or auth response. 
    // Even if profiles table doesn't exist, we can confirm the API structure at least didn't throw a network error.
    if (error && error.message.includes('FetchError')) {
      return { success: false, message: 'Network connection failed. Check your Supabase URL.' };
    }
    
    return { 
      success: true, 
      message: error && error.code === 'PGRST116' || error === null
        ? 'Successfully connected to database API.' 
        : `Connected, but received: ${error.message}. (Ensure the profiles table is configured)` 
    };
  } catch (e: any) {
    return { success: false, message: e.message || 'Verification failed. Double check your settings.' };
  }
}
