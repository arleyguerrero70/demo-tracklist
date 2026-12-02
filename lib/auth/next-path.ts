const BLOCKED = new Set(['/login', '/auth/callback'])

// Only allow a same-site path after login, so "?next=" cannot be an open redirect.
export function safeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\')) return '/'
  const pathname = raw.split('?')[0]
  return BLOCKED.has(pathname) ? '/' : raw
}
