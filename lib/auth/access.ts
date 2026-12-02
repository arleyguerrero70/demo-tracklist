export type AccessDecision =
  | { action: 'allow' }
  | { action: 'redirect'; to: string }

const LOGIN_PATH = '/login'
const CALLBACK_PATH = '/auth/callback'

export function decideAccess(input: { pathname: string; isSignedIn: boolean }): AccessDecision {
  const { pathname, isSignedIn } = input

  if (pathname === CALLBACK_PATH) return { action: 'allow' }

  if (pathname === LOGIN_PATH) {
    return isSignedIn ? { action: 'redirect', to: '/' } : { action: 'allow' }
  }

  return isSignedIn ? { action: 'allow' } : { action: 'redirect', to: LOGIN_PATH }
}
