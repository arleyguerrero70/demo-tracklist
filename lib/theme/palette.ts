// The five colours a person can pick as their main colour.
//
// Why these: blue is the most used colour in digital products and the safest default.
// Green, purple, orange and pink are the next most popular accents. Red is left out on
// purpose because it already means "error" in the interface.
//
// Every value is checked against WCAG AA (4.5:1) in palette.test.ts:
//  - from / to: the button gradient, with white text on top.
//  - onDark:  accent used as text or icon on the dark surface (a lighter tone).
//  - onLight: accent used as text or icon on the light surface (a darker tone).

export const ACCENT_IDS = ['azul', 'verde', 'morado', 'naranja', 'rosa'] as const
export type AccentId = (typeof ACCENT_IDS)[number]

export const DEFAULT_ACCENT: AccentId = 'azul'
export const ACCENT_STORAGE_KEY = 'accent'

export type AccentColors = {
  label: string
  from: string
  to: string
  onDark: string
  onLight: string
}

export const PALETTE: Record<AccentId, AccentColors> = {
  azul: { label: 'Azul', from: '#1a78d0', to: '#4e4af2', onDark: '#3d9cea', onLight: '#1561ad' },
  verde: { label: 'Verde', from: '#12805c', to: '#0b6a58', onDark: '#3ddc97', onLight: '#0c7048' },
  morado: { label: 'Morado', from: '#8a4ae0', to: '#5b2fc4', onDark: '#b794f6', onLight: '#6d3fd1' },
  naranja: { label: 'Naranja', from: '#bd520a', to: '#a0400a', onDark: '#ffa15a', onLight: '#9a4208' },
  rosa: { label: 'Rosa', from: '#d6336c', to: '#a61e4d', onDark: '#ff8fb1', onLight: '#b8225c' },
}

// The two neutral surfaces the accent has to stand out against.
export const SURFACES = { dark: '#242c3b', light: '#e6ebf3' } as const

export function isAccentId(value: string | null | undefined): value is AccentId {
  return typeof value === 'string' && (ACCENT_IDS as readonly string[]).includes(value)
}
