import { describe, expect, test } from 'vitest'
import { ACTION_IDS, DEFAULT_SCHEDULE } from '@/lib/avatar/state'
import { ACTION_LABELS, parseActionId, visibleActions } from './catalog'

describe('daily action catalog', () => {
  test('every action has a label and a hint', () => {
    for (const id of ACTION_IDS) {
      expect(ACTION_LABELS[id].title.length).toBeGreaterThan(2)
      expect(ACTION_LABELS[id].hint.length).toBeGreaterThan(2)
    }
  })

  test('parseActionId only accepts the fixed actions', () => {
    expect(parseActionId('banar')).toBe('banar')
    expect(parseActionId('inventada')).toBeNull()
    expect(parseActionId('')).toBeNull()
    expect(parseActionId(null)).toBeNull()
  })

  test('exercise only shows when it is enabled, and nothing else is ever hidden', () => {
    const off = visibleActions({ ...DEFAULT_SCHEDULE, exerciseEnabled: false })
    const on = visibleActions({ ...DEFAULT_SCHEDULE, exerciseEnabled: true })
    expect(off).not.toContain('ejercicio')
    expect(on).toContain('ejercicio')
    expect(off).toHaveLength(ACTION_IDS.length - 1)
    expect(on).toEqual([...ACTION_IDS])
  })
})
