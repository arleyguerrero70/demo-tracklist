import { createBrowserClient } from '@supabase/ssr'
import { readSupabaseEnv } from './env'

// Browser client. Only the publishable key is ever used here.
export function createClient() {
  const { url, publishableKey } = readSupabaseEnv({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  })
  return createBrowserClient(url, publishableKey)
}
