import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    '[Supabase] Missing environment variables.\n' +
    'Make sure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in your .env file.'
  );
}

// Main Supabase client — uses the anon/publishable key (safe for frontend)
export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
);

// ─── Legacy helpers (kept for backward compatibility) ────────────────────────

export const getSupabaseConfig = () => ({
  url: supabaseUrl || '',
  key: supabaseAnonKey || '',
});

export const getSupabase = () => supabase;

export const resetSupabaseClient = () => {
  // No-op: client is now a singleton created at module load
};
