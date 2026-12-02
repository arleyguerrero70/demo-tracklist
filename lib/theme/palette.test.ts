import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { contrastRatio } from './contrast'
import { ACCENT_IDS, DEFAULT_ACCENT, PALETTE, SURFACES, isAccentId } from './palette'

const AA_TEXT = 4.5

describe('palette', () => {
  test('offers exactly five colours, with gold instead of orange, and blue is the default', () => {
    expect(ACCENT_IDS).toHaveLength(5)
    expect(ACCENT_IDS).toContain('dorado')
    expect(ACCENT_IDS).not.toContain('naranja')
    expect(DEFAULT_ACCENT).toBe('azul')
    expect(isAccentId('azul')).toBe(true)
    expect(isAccentId('rojo')).toBe(false)
  })

  test.each(ACCENT_IDS)('%s: the button label is readable on both ends of the gradient', (id) => {
    const { from, to, onAccent } = PALETTE[id]
    expect(contrastRatio(onAccent, from)).toBeGreaterThanOrEqual(AA_TEXT)
    expect(contrastRatio(onAccent, to)).toBeGreaterThanOrEqual(AA_TEXT)
  })

  test.each(ACCENT_IDS)('%s: accent text is readable on the dark and light surfaces', (id) => {
    const { onDark, onLight } = PALETTE[id]
    expect(contrastRatio(onDark, SURFACES.dark)).toBeGreaterThanOrEqual(AA_TEXT)
    expect(contrastRatio(onLight, SURFACES.light)).toBeGreaterThanOrEqual(AA_TEXT)
  })

  test('every colour has a distinct look', () => {
    const froms = ACCENT_IDS.map((id) => PALETTE[id].from)
    expect(new Set(froms).size).toBe(ACCENT_IDS.length)
  })
})

describe('globals.css stays in sync with the palette', () => {
  const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf8')

  // azul is the default, so it lives in the plain :root block; the rest use data-accent.
  function blockFor(id: string): string {
    const selector = id === DEFAULT_ACCENT ? ':root {' : `:root[data-accent="${id}"] {`
    const start = css.indexOf(selector)
    expect(start, `missing CSS block for ${id}`).toBeGreaterThanOrEqual(0)
    return css.slice(start, css.indexOf('}', start))
  }

  test.each(ACCENT_IDS)('%s: CSS variables match the palette values', (id) => {
    const block = blockFor(id).toLowerCase()
    const { from, to, onAccent, onDark, onLight } = PALETTE[id]
    expect(block).toContain(`--on-primary: ${onAccent};`)
    expect(block).toContain(`--primary-from: ${from};`)
    expect(block).toContain(`--primary-to: ${to};`)
    expect(block).toContain(`--accent-on-dark: ${onDark};`)
    expect(block).toContain(`--accent-on-light: ${onLight};`)
  })

  test('dark surface colour in CSS matches SURFACES', () => {
    expect(css.toLowerCase()).toContain(`--bg: ${SURFACES.dark};`)
    expect(css.toLowerCase()).toContain(`--bg: ${SURFACES.light};`)
  })
})
