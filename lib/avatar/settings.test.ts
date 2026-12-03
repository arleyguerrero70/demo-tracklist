import { describe, expect, test } from 'vitest'
import { avatarFromRow, avatarToRow } from './row'
import { defaultAvatarSettings, validateAvatarInput } from './settings'

describe('defaultAvatarSettings', () => {
  test('starts from the gender chosen in the profile', () => {
    expect(defaultAvatarSettings('mujer').hero).toBe('femenino')
    expect(defaultAvatarSettings('hombre').hero).toBe('masculino')
  })
  test('"prefer not to say" starts from the masculine hero, which can be changed', () => {
    expect(defaultAvatarSettings('prefiero_no_decir').hero).toBe('masculino')
  })
  test('the original outfit is the default', () => {
    expect(defaultAvatarSettings('hombre')).toMatchObject({ skin: 'trigueno', hair: 'negro', outfit: 'original' })
  })
})

describe('validateAvatarInput', () => {
  const valid = { hero: 'femenino', skin: 'moreno', hair: 'rubio', outfit: 'mi_color' }
  test('accepts a complete choice', () => {
    expect(validateAvatarInput(valid)).toEqual({ ok: true, value: valid })
  })
  test('rejects each unknown value with its own error', () => {
    const result = validateAvatarInput({ hero: 'robot', skin: 'azul', hair: '', outfit: 'x' })
    expect(result).toMatchObject({
      ok: false,
      errors: { hero: expect.any(String), skin: expect.any(String), hair: expect.any(String), outfit: expect.any(String) },
    })
  })
  test('only reports the fields that are wrong', () => {
    const result = validateAvatarInput({ ...valid, skin: 'nope' })
    expect(result).toMatchObject({ ok: false, errors: { skin: expect.any(String) } })
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(['skin'])
  })
})

describe('avatar row mapping', () => {
  test('maps a row both ways', () => {
    const settings = { hero: 'femenino', skin: 'claro', hair: 'rojo', outfit: 'mi_color' } as const
    expect(avatarToRow('user-1', settings)).toEqual({
      user_id: 'user-1',
      hero: 'femenino',
      skin: 'claro',
      hair: 'rojo',
      outfit: 'mi_color',
    })
    expect(avatarFromRow({ hero: 'femenino', skin: 'claro', hair: 'rojo', outfit: 'mi_color' })).toEqual(settings)
  })
  test('falls back to defaults for values it does not know', () => {
    expect(avatarFromRow({ hero: 'x', skin: 'x', hair: 'x', outfit: 'x' })).toEqual({
      hero: 'masculino',
      skin: 'trigueno',
      hair: 'negro',
      outfit: 'original',
    })
  })
})
