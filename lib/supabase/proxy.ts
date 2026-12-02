import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { decideAccess } from '@/lib/auth/access'
import { readSupabaseEnv } from './env'

// Refreshes the auth session cookie, then applies the access rule.
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request })

  const { url, publishableKey } = readSupabaseEnv({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  })

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })

  // getClaims() validates the JWT; getSession() alone must not be trusted here.
  const { data } = await supabase.auth.getClaims()
  const decision = decideAccess({ pathname: request.nextUrl.pathname, isSignedIn: Boolean(data?.claims) })

  if (decision.action === 'redirect') {
    const redirect = NextResponse.redirect(new URL(decision.to, request.url))
    // Keep any refreshed session cookies on the redirect too.
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c))
    return redirect
  }
  return response
}
