import { describe, expect, test } from 'vitest'
import { PREVIEW_MORNING, PREVIEW_READY } from './previews'
import { DEFAULT_SCHEDULE, deriveAvatar, type ActionId } from './state'

const at = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return new Date(Date.UTC(2026, 11, 3, h + 5, m))
}
const look = (hhmm: string, ...ids: ActionId[]) => {
  const a = deriveAvatar({ now: at(hhmm), schedule: DEFAULT_SCHEDULE, done: new Set(ids) })
  return {
    face: a.face,
    hair: a.hair,
    eyeGunk: a.eyeGunk,
    breath: a.breath,
    body: a.body,
    glasses: a.glasses,
    flies: a.flies,
    shine: a.shine,
    mask: a.mask,
  }
}

describe('avatar editor previews', () => {
  test('"morning" is exactly how the avatar looks when the day starts', () => {
    expect(PREVIEW_MORNING).toEqual({ ...look('06:00'), face: 'despierto' })
  })
  test('"ready" is exactly how it looks once woken up and showered', () => {
    expect(PREVIEW_READY).toEqual(look('10:00', 'despertar', 'banar'))
  })
})
