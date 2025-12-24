import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;

// Create Supabase client with auto-refresh disabled to prevent immediate fetch errors
export const supabase = createClient(supabaseUrl, publicAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: true,
    detectSessionInUrl: false
  }
});

// Helper function to safely call Supabase methods
export async function safeSupabaseCall<T>(
  fn: () => Promise<T>,
  fallback?: T
): Promise<{ data: T | undefined; error: any }> {
  try {
    const result = await fn();
    return { data: result, error: null };
  } catch (error) {
    console.error('Supabase call failed:', error);
    return { data: fallback, error };
  }
}
