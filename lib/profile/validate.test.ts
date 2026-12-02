import { describe, expect, test } from 'vitest'
import { validateProfileInput } from './validate'

const today = new Date('2026-12-02T12:00:00Z')

describe('validateProfileInput', () => {
  test('accepts a complete profile and trims the name', () => {
    const result = validateProfileInput(
      { displayName: '  Arley  ', gender: 'hombre', birthDate: '1990-05-17', primaryColor: 'verde' },
      today,
    )
    expect(result).toEqual({
      ok: true,
      value: { displayName: 'Arley', gender: 'hombre', birthDate: '1990-05-17', primaryColor: 'verde' },
    })
  })

  test('requires a name', () => {
    const result = validateProfileInput(
      { displayName: '   ', gender: 'mujer', birthDate: '', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { displayName: expect.any(String) } })
  })

  test('rejects a name longer than 60 characters', () => {
    const result = validateProfileInput(
      { displayName: 'a'.repeat(61), gender: 'mujer', birthDate: '', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { displayName: expect.any(String) } })
  })

  test('defaults gender to "prefiero_no_decir" when it is empty', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: '', birthDate: '', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: true, value: { gender: 'prefiero_no_decir' } })
  })

  test('rejects a gender outside the three allowed values', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'otro', birthDate: '', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { gender: expect.any(String) } })
  })

  test('treats an empty birth date as not provided', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'mujer', birthDate: '', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: true, value: { birthDate: null } })
  })

  test('rejects a birth date that is not a real calendar date', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'mujer', birthDate: '1990-02-31', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { birthDate: expect.any(String) } })
  })

  test('rejects a birth date in the future', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'mujer', birthDate: '2027-01-01', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { birthDate: expect.any(String) } })
  })

  test('rejects a birth date before 1900', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'mujer', birthDate: '1899-12-31', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { birthDate: expect.any(String) } })
  })

  test('reports every invalid field at once', () => {
    const result = validateProfileInput(
      { displayName: '', gender: 'otro', birthDate: 'ayer', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({
      ok: false,
      errors: {
        displayName: expect.any(String),
        gender: expect.any(String),
        birthDate: expect.any(String),
      },
    })
  })

  test('defaults the primary colour to "azul" when it is empty', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'mujer', birthDate: '', primaryColor: '' },
      today,
    )
    expect(result).toMatchObject({ ok: true, value: { primaryColor: 'azul' } })
  })

  test('rejects a primary colour that is not in the palette', () => {
    const result = validateProfileInput(
      { displayName: 'Ana', gender: 'mujer', birthDate: '', primaryColor: 'rojo' },
      today,
    )
    expect(result).toMatchObject({ ok: false, errors: { primaryColor: expect.any(String) } })
  })
})
