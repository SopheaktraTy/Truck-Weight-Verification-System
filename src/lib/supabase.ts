import { createClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://tdrohatnwtgkvpkdbdoj.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRkcm9oYXRud3Rna3Zwa2RiZG9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQzMDE2ODcsImV4cCI6MjEwOTg3NzY4N30.QjixEFlen6ICeq8_TWD3475wlU-gZVoeGPMFPoeY9U4';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-supabase-url')
);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
