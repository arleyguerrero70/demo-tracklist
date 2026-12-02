import { NextResponse, type NextRequest } from 'next/server'
import { safeNextPath } from '@/lib/auth/next-path'
import { createClient } from '@/lib/supabase/server'

// Google sends the person back here with a one-time code. We swap it for a
// session (stored in cookies) and then send them on, only to a same-site path.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const next = safeNextPath(searchParams.get('next'))

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(`${origin}${next}`)
  }
  return NextResponse.redirect(`${origin}/login?error=auth`)
}
