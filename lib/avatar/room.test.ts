import { describe, expect, test } from 'vitest'
import { roomMarkup } from './room'

describe('roomMarkup', () => {
  test('draws something clean for every bed × room combination', () => {
    for (const bed of ['destendida', 'tendida'] as const)
      for (const room of ['desordenado', 'ordenado'] as const) {
        const svg = roomMarkup({ bed, room })
        expect(svg.length).toBeGreaterThan(500)
        expect(svg).not.toMatch(/undefined|NaN/)
      }
  })

  test('a messy room and a tidy room look different, and so do the two beds', () => {
    const a = roomMarkup({ bed: 'tendida', room: 'ordenado' })
    expect(roomMarkup({ bed: 'tendida', room: 'desordenado' })).not.toBe(a)
    expect(roomMarkup({ bed: 'destendida', room: 'ordenado' })).not.toBe(a)
  })

  test('the sleeper goes between the pillow and the blanket', () => {
    const svg = roomMarkup({ bed: 'destendida', room: 'ordenado', sleeper: '<g id="SLEEPER"/>' })
    expect(svg).toContain('id="SLEEPER"')
    expect(svg.indexOf('id="pillow"')).toBeLessThan(svg.indexOf('id="SLEEPER"'))
    expect(svg.indexOf('id="SLEEPER"')).toBeLessThan(svg.indexOf('id="blanket"'))
  })
})
