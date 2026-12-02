// The five colours a person can pick as their main colour.
//
// Why these: blue is the most used colour in digital products and the safest default.
// Green, purple, gold and berry are the next accents. Plain red is left out on purpose
// because it already means "error" in the interface; the berry is dark and magenta-leaning
// so it is not mistaken for an error message.
//
// Every value is checked against WCAG AA (4.5:1) in palette.test.ts:
//  - from / to: the button gradient, with the onAccent label on top (white, dark for gold).
//  - onDark:  accent used as text or icon on the dark surface (a lighter tone).
//  - onLight: accent used as text or icon on the light surface (a darker tone).

export const ACCENT_IDS = ['azul', 'verde', 'morado', 'dorado', 'rosa'] as const
export type AccentId = (typeof ACCENT_IDS)[number]

export const DEFAULT_ACCENT: AccentId = 'azul'
export const ACCENT_STORAGE_KEY = 'accent'

export type AccentColors = {
  label: string
  from: string
  to: string
  onAccent: string
  onDark: string
  onLight: string
}

export const PALETTE: Record<AccentId, AccentColors> = {
  azul: { label: 'Azul', from: '#1a78d0', to: '#4e4af2', onAccent: '#ffffff', onDark: '#3d9cea', onLight: '#1561ad' },
  verde: { label: 'Verde', from: '#12805c', to: '#0b6a58', onAccent: '#ffffff', onDark: '#3ddc97', onLight: '#0c7048' },
  morado: { label: 'Morado', from: '#8a4ae0', to: '#5b2fc4', onAccent: '#ffffff', onDark: '#b794f6', onLight: '#6d3fd1' },
  dorado: { label: 'Dorado', from: '#f2c14e', to: '#c8961e', onAccent: '#1b2333', onDark: '#f2c14e', onLight: '#7a5800' },
  rosa: { label: 'Rosa', from: '#b4206a', to: '#7a1450', onAccent: '#ffffff', onDark: '#f28cc0', onLight: '#a3175a' },
}

// The two neutral surfaces the accent has to stand out against.
export const SURFACES = { dark: '#242c3b', light: '#e6ebf3' } as const

export function isAccentId(value: string | null | undefined): value is AccentId {
  return typeof value === 'string' && (ACCENT_IDS as readonly string[]).includes(value)
}
