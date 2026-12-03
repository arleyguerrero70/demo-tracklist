import { describe, expect, test } from 'vitest'
import { ACCENT_IDS, PALETTE } from '@/lib/theme/palette'
import { heroColors, HAIR_COLORS, SKIN_COLORS } from './look'
import { HAIR_IDS, SKIN_IDS, type AvatarSettings } from './settings'

const base: AvatarSettings = { hero: 'masculino', skin: 'trigueno', hair: 'negro', outfit: 'original' }

describe('skin and hair', () => {
  test('every id has a colour', () => {
    for (const id of SKIN_IDS) expect(SKIN_COLORS[id]).toMatch(/^#[0-9a-f]{6}$/)
    for (const id of HAIR_IDS) {
      expect(HAIR_COLORS[id].base).toMatch(/^#[0-9a-f]{6}$/)
      expect(HAIR_COLORS[id].highlight).toMatch(/^#[0-9a-f]{6}$/)
    }
  })
  test('the chosen skin and hair end up in the colour set', () => {
    const c = heroColors({ ...base, skin: 'oscuro', hair: 'rojo' }, 'azul')
    expect(c.skin).toBe(SKIN_COLORS.oscuro)
    expect(c.hair).toBe(HAIR_COLORS.rojo.base)
    expect(c.hairHighlight).toBe(HAIR_COLORS.rojo.highlight)
  })
})

describe('original outfit', () => {
  test('the masculine hero is red and gold, whatever the main colour is', () => {
    const c = heroColors(base, 'verde')
    expect(c.hood).toBe('#b3202a')
    expect(c.trim).toBe('#e0b13a')
  })
  test('the feminine hero is red, blue and gold', () => {
    const c = heroColors({ ...base, hero: 'femenino' }, 'verde')
    expect(c.hood).toBe('#2b4ea2')
    expect(c.suit).toBe('#c4242f')
    expect(c.trim).toBe('#e0b13a')
  })
})

describe('outfit in the main colour', () => {
  test.each(ACCENT_IDS)('%s: uses the main colour for the suit', (accent) => {
    const m = heroColors({ ...base, outfit: 'mi_color' }, accent)
    const f = heroColors({ ...base, hero: 'femenino', outfit: 'mi_color' }, accent)
    for (const c of [m, f]) {
      expect([PALETTE[accent].from, PALETTE[accent].to]).toContain(c.hood)
      expect([PALETTE[accent].from, PALETTE[accent].to]).toContain(c.suit)
    }
  })
  test.each(ACCENT_IDS)('%s: the details never blend into the hood', (accent) => {
    for (const hero of ['masculino', 'femenino'] as const) {
      const c = heroColors({ ...base, hero, outfit: 'mi_color' }, accent)
      expect(c.trim).not.toBe(c.hood)
      expect(c.mask).not.toBe(c.hood)
    }
  })
})
