export type SupabaseEnv = {
  url: string
  publishableKey: string
}

type EnvSource = Record<string, string | undefined>

const URL_VAR = 'NEXT_PUBLIC_SUPABASE_URL'
const KEY_VAR = 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'

export function readSupabaseEnv(env: EnvSource): SupabaseEnv {
  const url = env[URL_VAR]
  const publishableKey = env[KEY_VAR]

  if (!url) throw new Error(`Missing environment variable ${URL_VAR}`)
  if (!publishableKey) throw new Error(`Missing environment variable ${KEY_VAR}`)

  if (!url.startsWith('https://')) {
    throw new Error(`${URL_VAR} must start with https://`)
  }
  if (publishableKey.startsWith('sb_secret_')) {
    throw new Error(
      `${KEY_VAR} holds a secret key. Use the publishable key: a secret key must never reach the browser.`,
    )
  }

  return { url, publishableKey }
}
