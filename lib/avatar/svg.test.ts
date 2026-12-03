import { describe, expect, test } from 'vitest'
import { heroColors } from './look'
import { PREVIEW_MORNING, PREVIEW_READY, type AvatarLook } from './previews'
import { HEROES, SKIN_IDS, type AvatarSettings } from './settings'
import { heroMarkup } from './svg'

const settings = (over: Partial<AvatarSettings> = {}): AvatarSettings => ({
  hero: 'masculino',
  skin: 'trigueno',
  hair: 'negro',
  outfit: 'original',
  ...over,
})

describe('heroMarkup', () => {
  test('uses the chosen skin and hair colours', () => {
    const s = settings({ skin: 'oscuro', hair: 'rojo' })
    const c = heroColors(s, 'azul')
    expect(heroMarkup(s.hero, c, PREVIEW_READY)).toContain(c.skin)
    expect(heroMarkup(s.hero, c, PREVIEW_MORNING)).toContain(c.hair)
  })

  test('the hair only shows when the hood is down, in the morning', () => {
    const c = heroColors(settings({ hair: 'rojo' }), 'azul')
    expect(heroMarkup('masculino', c, PREVIEW_READY)).not.toContain(c.hair)
    expect(heroMarkup('masculino', c, PREVIEW_MORNING)).toContain(c.hair)
  })

  test('every combination of states draws something clean (no undefined or NaN)', () => {
    const faces: AvatarLook['face'][] = ['dormido', 'somnoliento', 'despierto']
    const bodies: AvatarLook['body'][] = ['debil', 'normal', 'musculoso']
    for (const hero of HEROES)
      for (const skin of SKIN_IDS)
        for (const face of faces)
          for (const hair of ['despeinado', 'peinado'] as const)
            for (const body of bodies)
              for (const glasses of [true, false]) {
                const look: AvatarLook = { ...PREVIEW_READY, face, hair, body, glasses }
                const svg = heroMarkup(hero, heroColors(settings({ hero, skin }), 'dorado'), look)
                expect(svg.length).toBeGreaterThan(100)
                expect(svg).not.toMatch(/undefined|NaN/)
              }
  })

  test('glasses, flies and shine only appear when asked for', () => {
    const c = heroColors(settings(), 'azul')
    const plain = heroMarkup('masculino', c, { ...PREVIEW_READY, shine: false })
    expect(plain).not.toContain('fill-opacity=".3"')
    expect(heroMarkup('masculino', c, { ...PREVIEW_READY, glasses: true })).toContain('fill-opacity=".3"')
    expect(heroMarkup('masculino', c, PREVIEW_MORNING)).toContain('stroke-dasharray')
  })
})

describe('animation hooks', () => {
  const c = heroColors(settings(), 'azul')
  test('the morning look has moving flies and smell, the ready look has twinkling sparkles', () => {
    const morning = heroMarkup('masculino', c, PREVIEW_MORNING)
    expect(morning).toContain('anim-fly')
    expect(morning).toContain('anim-wave')
    expect(heroMarkup('masculino', c, PREVIEW_READY)).toContain('anim-twinkle')
  })

  test('an awake hero blinks, a sleeping one does not', () => {
    expect(heroMarkup('masculino', c, PREVIEW_READY)).toContain('anim-blink')
    expect(heroMarkup('masculino', c, { ...PREVIEW_READY, face: 'dormido' })).not.toContain('anim-blink')
  })
})
