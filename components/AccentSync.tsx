'use client'

import { useEffect } from 'react'
import { ACCENT_STORAGE_KEY, type AccentId } from '@/lib/theme/palette'

// Makes this device show the colour saved in the person's profile.
export function AccentSync({ accent }: { accent: AccentId }) {
  useEffect(() => {
    document.documentElement.dataset.accent = accent
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, accent)
    } catch {
      // Storage can be blocked; the colour still applies for this visit.
    }
  }, [accent])
  return null
}
