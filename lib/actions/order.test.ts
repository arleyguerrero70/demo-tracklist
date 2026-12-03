import { describe, expect, test } from 'vitest'
import { ACTION_IDS } from '@/lib/avatar/state'
import { moveAction, normalizeOrder } from './order'

const visible = [...ACTION_IDS]

describe('normalizeOrder', () => {
  test('without a saved order, the default order is used', () => {
    expect(normalizeOrder(null, visible)).toEqual(visible)
    expect(normalizeOrder([], visible)).toEqual(visible)
  })

  test('keeps the saved order, drops unknown or repeated ids and appends the missing ones', () => {
    const result = normalizeOrder(['cena', 'inventada', 'cena', 'banar'], visible)
    expect(result.slice(0, 2)).toEqual(['cena', 'banar'])
    expect(result).toHaveLength(visible.length)
    expect(new Set(result).size).toBe(visible.length)
  })

  test('only returns visible actions (a hidden one never shows)', () => {
    const without = visible.filter((id) => id !== 'ejercicio')
    expect(normalizeOrder(['ejercicio', 'cena'], without)).not.toContain('ejercicio')
  })
})

describe('moveAction', () => {
  test('moves one step up or down', () => {
    expect(moveAction(['banar', 'cena', 'estudiar'], 'cena', -1)).toEqual(['cena', 'banar', 'estudiar'])
    expect(moveAction(['banar', 'cena', 'estudiar'], 'cena', 1)).toEqual(['banar', 'estudiar', 'cena'])
  })

  test('does nothing at the ends or for an unknown action', () => {
    expect(moveAction(['banar', 'cena'], 'banar', -1)).toEqual(['banar', 'cena'])
    expect(moveAction(['banar', 'cena'], 'cena', 1)).toEqual(['banar', 'cena'])
    expect(moveAction(['banar', 'cena'], 'estudiar', 1)).toEqual(['banar', 'cena'])
  })
})
