import { createClient } from '@/lib/supabase/server'

export type CurrentUser = {
  id: string
  email: string | null
  metadata: Record<string, unknown>
}

// The signed-in person, verified from the session token (not just read from the cookie).
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims
  if (!claims) return null
  return {
    id: claims.sub,
    email: typeof claims.email === 'string' ? claims.email : null,
    metadata: (claims.user_metadata ?? {}) as Record<string, unknown>,
  }
}
