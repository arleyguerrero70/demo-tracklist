import { describe, expect, test } from 'vitest'
import { heroColors } from './look'
import { sceneMarkup } from './scene'
import { DEFAULT_SCHEDULE, deriveAvatar, type ActionId } from './state'

const at = (iso: string, done: ActionId[] = []) =>
  deriveAvatar({ now: new Date(iso), schedule: DEFAULT_SCHEDULE, done: new Set(done) })
const colors = heroColors({ hero: 'masculino', skin: 'trigueno', hair: 'negro', outfit: 'original' }, 'azul')

describe('sceneMarkup', () => {
  test('asleep: the head is on the pillow and Zzz shows', () => {
    const svg = sceneMarkup('masculino', colors, at('2026-12-03T04:00:00-05:00'))
    expect(svg).toContain('Zzz')
    expect(svg.indexOf('id="pillow"')).toBeLessThan(svg.indexOf('id="sleeping-head"'))
  })

  test('awake: the avatar stands in the room and there is no Zzz', () => {
    const svg = sceneMarkup('femenino', colors, at('2026-12-03T10:00:00-05:00'))
    expect(svg).not.toContain('Zzz')
    expect(svg).toContain('id="standing"')
  })

  test('draws clean markup for every moment of the day', () => {
    for (let h = 0; h < 24; h++) {
      const iso = `2026-12-03T${String(h).padStart(2, '0')}:30:00-05:00`
      for (const done of [[], ['despertar', 'banar', 'tenderCama', 'ordenarCuarto']] as ActionId[][]) {
        const svg = sceneMarkup('masculino', colors, at(iso, done))
        expect(svg).not.toMatch(/undefined|NaN/)
      }
    }
  })
})

describe('scene animation hooks', () => {
  test('the standing hero breathes, the sleeper breathes and Zzz floats, curtains sway', () => {
    const up = sceneMarkup('masculino', colors, at('2026-12-03T10:00:00-05:00'))
    expect(up).toContain('anim-bob')
    expect(up).toContain('anim-sway')
    const down = sceneMarkup('masculino', colors, at('2026-12-03T04:00:00-05:00'))
    expect(down).toContain('anim-breathe')
    expect(down).toContain('anim-zzz')
  })
})
