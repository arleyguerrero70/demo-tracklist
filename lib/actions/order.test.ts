import { describe, expect, test } from 'vitest'
import { ACTION_IDS } from '@/lib/avatar/state'
import { moveTo, normalizeOrder } from './order'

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

describe('moveTo (drag and drop)', () => {
  test('puts the dragged action where the target was', () => {
    expect(moveTo(['banar', 'cena', 'estudiar'], 'banar', 'estudiar')).toEqual(['cena', 'estudiar', 'banar'])
    expect(moveTo(['banar', 'cena', 'estudiar'], 'estudiar', 'banar')).toEqual(['estudiar', 'banar', 'cena'])
  })

  test('does nothing when dropped on itself or on an unknown action', () => {
    expect(moveTo(['banar', 'cena'], 'banar', 'banar')).toEqual(['banar', 'cena'])
    expect(moveTo(['banar', 'cena'], 'banar', 'estudiar')).toEqual(['banar', 'cena'])
  })
})
