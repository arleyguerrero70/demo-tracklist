import { describe, expect, test } from 'vitest'
import { fromRow, toRow } from './row'

describe('profile row mapping', () => {
  test('maps a database row to a Profile', () => {
    expect(
      fromRow({ display_name: 'Arley', gender: 'hombre', birth_date: '1990-05-17', primary_color: 'verde' }),
    ).toEqual({ displayName: 'Arley', gender: 'hombre', birthDate: '1990-05-17', primaryColor: 'verde' })
  })

  test('keeps a missing birth date as null', () => {
    expect(
      fromRow({ display_name: 'Ana', gender: 'mujer', birth_date: null, primary_color: 'azul' }).birthDate,
    ).toBeNull()
  })

  test('falls back to safe defaults if the row holds an unknown value', () => {
    const profile = fromRow({ display_name: 'Ana', gender: 'otro', birth_date: null, primary_color: 'rojo' })
    expect(profile.gender).toBe('prefiero_no_decir')
    expect(profile.primaryColor).toBe('azul')
  })

  test('builds the row to save, using the signed-in user id', () => {
    expect(
      toRow('user-1', { displayName: 'Arley', gender: 'hombre', birthDate: null, primaryColor: 'rosa' }),
    ).toEqual({ id: 'user-1', display_name: 'Arley', gender: 'hombre', birth_date: null, primary_color: 'rosa' })
  })
})
