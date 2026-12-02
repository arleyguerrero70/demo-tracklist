import { describe, expect, it } from 'vitest'
import { safeNextPath } from './next-path'

describe('safeNextPath', () => {
  it('keeps a local path', () => {
    expect(safeNextPath('/perfil')).toBe('/perfil')
    expect(safeNextPath('/tickets?dia=hoy')).toBe('/tickets?dia=hoy')
  })

  it('defaults to home when missing or empty', () => {
    expect(safeNextPath(null)).toBe('/')
    expect(safeNextPath('')).toBe('/')
  })

  it('rejects absolute URLs to other sites', () => {
    expect(safeNextPath('https://evil.example')).toBe('/')
    expect(safeNextPath('//evil.example')).toBe('/')
  })

  it('rejects backslash tricks and paths not starting with a slash', () => {
    expect(safeNextPath('/\\evil.example')).toBe('/')
    expect(safeNextPath('perfil')).toBe('/')
  })

  it('never sends people back to the login or callback', () => {
    expect(safeNextPath('/login')).toBe('/')
    expect(safeNextPath('/auth/callback')).toBe('/')
  })
})
