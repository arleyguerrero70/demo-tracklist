import { describe, expect, test } from 'vitest'
import { applyToggle } from './done'

describe('applyToggle', () => {
  test('marks an action as done once, never twice', () => {
    expect(applyToggle(['banar'], 'cena', true)).toEqual(['banar', 'cena'])
    expect(applyToggle(['banar'], 'banar', true)).toEqual(['banar'])
  })

  test('undoes an action and leaves the rest alone', () => {
    expect(applyToggle(['banar', 'cena'], 'banar', false)).toEqual(['cena'])
    expect(applyToggle([], 'banar', false)).toEqual([])
  })

  test('does not change the list it receives', () => {
    const before = ['banar'] as const
    applyToggle(before, 'cena', true)
    expect(before).toEqual(['banar'])
  })
})
