import { describe, expect, test } from 'vitest'
import { googleDefaults } from './google'

describe('googleDefaults', () => {
  test('uses the full name from Google when present', () => {
    expect(
      googleDefaults({ email: 'ana@example.com', metadata: { full_name: 'Ana Gómez', name: 'Ana' } }),
    ).toEqual({ displayName: 'Ana Gómez', email: 'ana@example.com' })
  })

  test('falls back to "name" when there is no full name', () => {
    expect(googleDefaults({ email: 'a@x.co', metadata: { name: 'Ana' } }).displayName).toBe('Ana')
  })

  test('falls back to the part of the email before the @', () => {
    expect(googleDefaults({ email: 'ana.gomez@example.com', metadata: {} }).displayName).toBe('ana.gomez')
  })

  test('ignores values that are not text and trims spaces', () => {
    expect(googleDefaults({ email: 'a@x.co', metadata: { full_name: 42, name: '  Ana  ' } }).displayName).toBe('Ana')
  })

  test('returns empty strings when Google gave nothing', () => {
    expect(googleDefaults({ email: null, metadata: {} })).toEqual({ displayName: '', email: '' })
  })

  test('cuts a very long name to the 60 characters the profile allows', () => {
    expect(googleDefaults({ email: null, metadata: { full_name: 'a'.repeat(100) } }).displayName).toHaveLength(60)
  })
})
