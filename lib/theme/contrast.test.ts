import { describe, expect, test } from 'vitest'
import { contrastRatio } from './contrast'

describe('contrastRatio (WCAG 2.x)', () => {
  test('black on white is 21:1', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1)
  })

  test('a colour against itself is 1:1', () => {
    expect(contrastRatio('#3d9cea', '#3d9cea')).toBeCloseTo(1, 5)
  })

  test('is symmetric', () => {
    expect(contrastRatio('#242c3b', '#ffffff')).toBeCloseTo(contrastRatio('#ffffff', '#242c3b'), 8)
  })

  test('matches a known reference: #767676 on white is about 4.54:1', () => {
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2)
  })
})
