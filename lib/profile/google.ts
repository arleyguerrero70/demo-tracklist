import { MAX_NAME_LENGTH } from './validate'

export type GoogleIdentity = {
  email: string | null
  metadata: Record<string, unknown>
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

// Starting name for the "confirm your data" screen, taken from the Google account.
// The email is only a last-resort fallback: it is never shown or stored here.
export function googleDisplayName({ email, metadata }: GoogleIdentity): string {
  const name = text(metadata.full_name) || text(metadata.name) || text(email).split('@')[0]
  return name.slice(0, MAX_NAME_LENGTH)
}
