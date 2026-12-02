import { describe, expect, it } from 'vitest'
import { resolveTheme } from './resolve'

describe('resolveTheme', () => {
  it('uses the stored choice when it is valid', () => {
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('falls back to the system preference when nothing is stored', () => {
    expect(resolveTheme(null, true)).toBe('dark')
    expect(resolveTheme(null, false)).toBe('light')
  })

  it('ignores a stored value that is not a theme', () => {
    expect(resolveTheme('purple', true)).toBe('dark')
    expect(resolveTheme('', false)).toBe('light')
  })
})
