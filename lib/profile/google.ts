import { MAX_NAME_LENGTH } from './validate'

export type GoogleIdentity = {
  email: string | null
  metadata: Record<string, unknown>
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

// Starting values for the "confirm your data" screen, taken from the Google account.
export function googleDefaults({ email, metadata }: GoogleIdentity): { displayName: string; email: string } {
  const address = text(email)
  const name = text(metadata.full_name) || text(metadata.name) || address.split('@')[0]
  return { displayName: name.slice(0, MAX_NAME_LENGTH), email: address }
}
