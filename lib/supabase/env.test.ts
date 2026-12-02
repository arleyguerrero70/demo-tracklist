import { describe, expect, test } from 'vitest'
import { readSupabaseEnv } from './env'

const valid = {
  NEXT_PUBLIC_SUPABASE_URL: 'https://abc123.supabase.co',
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_example',
}

describe('readSupabaseEnv', () => {
  test('returns the url and the publishable key when both are valid', () => {
    expect(readSupabaseEnv(valid)).toEqual({
      url: 'https://abc123.supabase.co',
      publishableKey: 'sb_publishable_example',
    })
  })

  test('names the variable when the url is missing', () => {
    expect(() =>
      readSupabaseEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: undefined }),
    ).toThrow('NEXT_PUBLIC_SUPABASE_URL')
  })

  test('names the variable when the key is missing', () => {
    expect(() =>
      readSupabaseEnv({
        ...valid,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: undefined,
      }),
    ).toThrow('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY')
  })

  test('rejects a secret key so it never reaches the browser', () => {
    expect(() =>
      readSupabaseEnv({
        ...valid,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_example',
      }),
    ).toThrow(/secret/i)
  })

  test('rejects a url that is not https', () => {
    expect(() =>
      readSupabaseEnv({
        ...valid,
        NEXT_PUBLIC_SUPABASE_URL: 'http://abc123.supabase.co',
      }),
    ).toThrow('https')
  })
})
