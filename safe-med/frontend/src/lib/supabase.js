// frontend/src/lib/supabase.js
import { createClient } from '@supabase/supabase-js';

// Real Supabase Credentials provided by user
export const SUPABASE_URL = "https://sfyfuqtduazpbgokawxm.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNmeWZ1cXRkdWF6cGJnb2thd3htIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3MTgxNzAsImV4cCI6MjA5NTI5NDE3MH0.LnoQYGHZEjq3K-BaCMJ_622OoT_dfy5-XjFVRIbxkhU";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Register
export async function signUp(email, password, fullName) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName
      }
    }
  });
  if (error) throw error;
  return data;
}

// Login
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

// Logout
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
