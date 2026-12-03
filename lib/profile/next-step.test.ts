import { describe, expect, test } from 'vitest'
import { destinationAfterHello } from './next-step'

describe('destinationAfterHello', () => {
  test('goes to the avatar editor when the person chose to customise', () => {
    expect(destinationAfterHello('avatar')).toBe('/avatar')
  })
  test('goes home when the person chose to skip', () => {
    expect(destinationAfterHello('home')).toBe('/home')
  })
  test('goes home for anything else, so a tampered value can never send people elsewhere', () => {
    for (const value of ['', 'https://evil.example', '//evil.example', '/login', null]) {
      expect(destinationAfterHello(value)).toBe('/home')
    }
  })
})
