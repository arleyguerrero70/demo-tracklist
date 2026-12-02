import { describe, expect, it } from 'vitest'
import { decideAccess } from './access'

describe('decideAccess', () => {
  it('lets signed-out visitors see the login page', () => {
    expect(decideAccess({ pathname: '/login', isSignedIn: false })).toEqual({ action: 'allow' })
  })

  it('lets the OAuth callback through while signed out', () => {
    expect(decideAccess({ pathname: '/auth/callback', isSignedIn: false })).toEqual({ action: 'allow' })
  })

  it('sends signed-out visitors from a private page to /login', () => {
    expect(decideAccess({ pathname: '/', isSignedIn: false })).toEqual({ action: 'redirect', to: '/login' })
    expect(decideAccess({ pathname: '/perfil', isSignedIn: false })).toEqual({ action: 'redirect', to: '/login' })
  })

  it('lets signed-in users reach private pages', () => {
    expect(decideAccess({ pathname: '/', isSignedIn: true })).toEqual({ action: 'allow' })
  })

  it('sends signed-in users away from the login page', () => {
    expect(decideAccess({ pathname: '/login', isSignedIn: true })).toEqual({ action: 'redirect', to: '/' })
  })

  it('does not treat lookalike paths as public', () => {
    expect(decideAccess({ pathname: '/login-admin', isSignedIn: false })).toEqual({ action: 'redirect', to: '/login' })
  })

  it('keeps the privacy page public for everyone, signed in or not', () => {
    expect(decideAccess({ pathname: '/privacidad', isSignedIn: false })).toEqual({ action: 'allow' })
    expect(decideAccess({ pathname: '/privacidad', isSignedIn: true })).toEqual({ action: 'allow' })
  })
})
