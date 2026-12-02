import { describe, expect, test } from 'vitest'
import { googleDisplayName } from './google'

describe('googleDisplayName', () => {
  test('uses the full name from Google when present', () => {
    expect(
      googleDisplayName({ email: 'ana@example.com', metadata: { full_name: 'Ana Gómez', name: 'Ana' } }),
    ).toBe('Ana Gómez')
  })

  test('falls back to "name" when there is no full name', () => {
    expect(googleDisplayName({ email: 'a@x.co', metadata: { name: 'Ana' } })).toBe('Ana')
  })

  test('falls back to the part of the email before the @', () => {
    expect(googleDisplayName({ email: 'ana.gomez@example.com', metadata: {} })).toBe('ana.gomez')
  })

  test('ignores values that are not text and trims spaces', () => {
    expect(googleDisplayName({ email: 'a@x.co', metadata: { full_name: 42, name: '  Ana  ' } })).toBe('Ana')
  })

  test('returns an empty name when Google gave nothing', () => {
    expect(googleDisplayName({ email: null, metadata: {} })).toBe('')
  })

  test('cuts a very long name to the 60 characters the profile allows', () => {
    expect(googleDisplayName({ email: null, metadata: { full_name: 'a'.repeat(100) } })).toHaveLength(60)
  })
})
