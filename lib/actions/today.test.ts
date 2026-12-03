import { expect, test } from 'vitest'
import { currentDayKey } from './today'

test('the day changes at wake-up time (Bogotá), not at midnight', () => {
  expect(currentDayKey(new Date('2026-12-04T03:00:00-05:00'))).toBe('2026-12-03')
  expect(currentDayKey(new Date('2026-12-04T06:00:00-05:00'))).toBe('2026-12-04')
})
