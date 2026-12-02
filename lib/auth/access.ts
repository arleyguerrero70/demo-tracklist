export type AccessDecision =
  | { action: 'allow' }
  | { action: 'redirect'; to: string }

const LOGIN_PATH = '/login'
// Reachable by everyone, signed in or not.
const ALWAYS_PUBLIC = new Set(['/auth/callback', '/privacidad'])

export function decideAccess(input: { pathname: string; isSignedIn: boolean }): AccessDecision {
  const { pathname, isSignedIn } = input

  if (ALWAYS_PUBLIC.has(pathname)) return { action: 'allow' }

  if (pathname === LOGIN_PATH) {
    return isSignedIn ? { action: 'redirect', to: '/' } : { action: 'allow' }
  }

  return isSignedIn ? { action: 'allow' } : { action: 'redirect', to: LOGIN_PATH }
}
