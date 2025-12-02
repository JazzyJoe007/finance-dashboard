import { createClient } from '@supabase/supabase-js';

// INSTRUCTIONS FOR DEPLOYMENT:
// 1. Go to https://supabase.com, create a project.
// 2. Get your URL and ANON KEY from Project Settings > API.
// 3. Add these as Environment Variables in Vercel (VITE_SUPABASE_URL, VITE_SUPABASE_KEY).

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
const supabaseKey = (import.meta as any).env.VITE_SUPABASE_KEY || '';

export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const fetchRealTransactions = async () => {
  if (!supabase) return null;
  
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) {
    console.error('Error fetching transactions:', error);
    return null;
  }
  return data;
};