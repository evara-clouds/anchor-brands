import { createClient } from '@supabase/supabase-js'

// Safe check for environment variables - won't throw during build
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Only throw error if we're in browser and variables are missing
// During build/SSR, we'll handle gracefully
if (typeof window !== 'undefined' && (!supabaseUrl || !supabaseKey)) {
  console.error('Missing Supabase environment variables. Check your .env.local file.')
}

// Create client with safe fallbacks
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    }
  }
)
