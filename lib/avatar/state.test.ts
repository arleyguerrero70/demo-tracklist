import { describe, expect, test } from 'vitest'
import {
  DEFAULT_SCHEDULE,
  availableActions,
  deriveAvatar,
  parseClock,
  type ActionId,
  type Schedule,
} from './state'

// Bogotá is UTC-5 all year, so 06:00 there is 11:00Z.
const at = (hhmm: string, date = '2026-12-03') => {
  const [h, m] = hhmm.split(':').map(Number)
  const [y, mo, d] = date.split('-').map(Number)
  return new Date(Date.UTC(y, mo - 1, d, h + 5, m))
}
const done = (...ids: ActionId[]) => new Set<ActionId>(ids)
const derive = (hhmm: string, d: Set<ActionId> = done(), schedule: Schedule = DEFAULT_SCHEDULE) =>
  deriveAvatar({ now: at(hhmm), schedule, done: d })

describe('parseClock', () => {
  test('turns HH:MM into minutes after midnight', () => {
    expect(parseClock('06:00')).toBe(360)
    expect(parseClock('13:30')).toBe(810)
  })
  test('rejects things that are not a clock time', () => {
    for (const bad of ['', '6', '25:00', '12:60', 'ab:cd', '06:0']) expect(parseClock(bad)).toBeNull()
  })
})

describe('the day starts at the wake-up time, in the user timezone', () => {
  test('before 06:00 the avatar is asleep and still belongs to the previous day', () => {
    const a = derive('05:59')
    expect(a.phase).toBe('dormido')
    expect(a.dayKey).toBe('2026-12-02')
  })
  test('at 06:00 a new day begins', () => {
    expect(derive('06:00').dayKey).toBe('2026-12-03')
  })
  test('the default bedtime is 22:00 (8 hours of sleep)', () => {
    expect(derive('21:59').phase).toBe('despierto')
    expect(derive('22:00').phase).toBe('dormido')
  })
})

describe('morning', () => {
  test('at wake-up time: sleepy, messy, eye gunk, bad breath, hungry', () => {
    expect(derive('06:00')).toMatchObject({
      phase: 'despierto',
      face: 'somnoliento',
      hair: 'despeinado',
      eyeGunk: true,
      breath: 'mala',
      belly: 'tripas',
    })
  })
  test('confirming wake-up wakes the face but not the hair', () => {
    expect(derive('06:05', done('despertar'))).toMatchObject({ face: 'despierto', hair: 'despeinado', eyeGunk: true })
  })
  test('confirming the shower fixes hair, gunk and breath', () => {
    expect(derive('06:30', done('despertar', 'banar'))).toMatchObject({
      hair: 'peinado',
      eyeGunk: false,
      breath: 'buena',
    })
  })
})

describe('hunger', () => {
  const woke = ['despertar', 'banar'] as const
  test('wakes up hungry before breakfast is confirmed', () => {
    expect(derive('07:00', done(...woke)).belly).toBe('tripas')
  })
  test('is satisfied after breakfast until lunch time', () => {
    expect(derive('09:30', done(...woke, 'desayuno')).belly).toBe('satisfecho')
    expect(derive('13:29', done(...woke, 'desayuno')).belly).toBe('satisfecho')
  })
  test('growls again once lunch time passes without confirming', () => {
    expect(derive('13:30', done(...woke, 'desayuno')).belly).toBe('tripas')
  })
  test('is satisfied again after lunch, and growls at dinner time if not confirmed', () => {
    const d = done(...woke, 'desayuno', 'almuerzo')
    expect(derive('15:00', d).belly).toBe('satisfecho')
    expect(derive('19:00', d).belly).toBe('tripas')
  })
  test('stays satisfied after dinner', () => {
    expect(derive('20:00', done(...woke, 'desayuno', 'almuerzo', 'cena')).belly).toBe('satisfecho')
  })
  test('missing breakfast keeps the avatar hungry even after lunch is confirmed', () => {
    expect(derive('14:00', done(...woke, 'almuerzo')).belly).toBe('tripas')
  })
  test('does not growl while asleep', () => {
    expect(derive('23:00', done()).belly).toBe('satisfecho')
  })
})

describe('exercise', () => {
  const on: Schedule = { ...DEFAULT_SCHEDULE, exerciseEnabled: true }
  test('stays normal when exercise is not enabled', () => {
    expect(derive('10:00').body).toBe('normal')
  })
  test('is weak when enabled and not done, muscular when done', () => {
    expect(derive('10:00', done(), on).body).toBe('debil')
    expect(derive('10:00', done('ejercicio'), on).body).toBe('musculoso')
  })
})

describe('asleep', () => {
  test('always sleeps tidy: neat hair, no eye gunk, no bad breath', () => {
    expect(derive('22:30', done())).toMatchObject({
      face: 'dormido',
      hair: 'peinado',
      eyeGunk: false,
      breath: 'buena',
    })
    expect(derive('05:59', done('despertar'))).toMatchObject({ hair: 'peinado', eyeGunk: false, breath: 'buena' })
  })
})

describe('meal slots and available actions', () => {
  test('lists the three meals with their status', () => {
    expect(derive('10:00', done('desayuno')).meals).toEqual([
      { id: 'desayuno', time: '09:00', status: 'hecha' },
      { id: 'almuerzo', time: '13:30', status: 'pendiente' },
      { id: 'cena', time: '19:00', status: 'pendiente' },
    ])
    expect(derive('14:00').meals[1].status).toBe('vencida')
  })
  test('nothing can be confirmed while asleep', () => {
    expect(availableActions({ now: at('23:00'), schedule: DEFAULT_SCHEDULE, done: done() })).toEqual([])
  })
  test('wake-up first, then the rest', () => {
    const base = { now: at('07:00'), schedule: DEFAULT_SCHEDULE }
    expect(availableActions({ ...base, done: done() })).toEqual(['despertar'])
    expect(availableActions({ ...base, done: done('despertar') })).toEqual([
      'banar',
      'desayuno',
      'almuerzo',
      'cena',
      'estudiar',
    ])
  })
  test('exercise only appears when enabled', () => {
    const on: Schedule = { ...DEFAULT_SCHEDULE, exerciseEnabled: true }
    expect(availableActions({ now: at('07:00'), schedule: on, done: done('despertar') })).toContain('ejercicio')
  })
})

describe('new traits', () => {
  test('study puts the glasses on', () => {
    expect(derive('10:00', done('despertar')).glasses).toBe(false)
    expect(derive('10:00', done('despertar', 'estudiar')).glasses).toBe(true)
  })
  test('flies buzz around the avatar from wake-up until the shower', () => {
    expect(derive('06:00').flies).toBe(true)
    expect(derive('10:00', done('despertar')).flies).toBe(true)
    expect(derive('10:00', done('despertar', 'banar')).flies).toBe(false)
  })
  test('the shower makes the avatar shine', () => {
    expect(derive('10:00', done('despertar')).shine).toBe(false)
    expect(derive('10:00', done('despertar', 'banar')).shine).toBe(true)
  })
  test('the antifaz sits on the forehead asleep, in the hair when messy, and over the eyes when clean', () => {
    expect(derive('23:00').mask).toBe('frente')
    expect(derive('07:00', done('despertar')).mask).toBe('cabello')
    expect(derive('07:00', done('despertar', 'banar')).mask).toBe('puesta')
  })
  test('while asleep there are no glasses, flies or shine', () => {
    expect(derive('23:00', done('despertar', 'banar', 'estudiar'))).toMatchObject({
      glasses: false,
      flies: false,
      shine: false,
    })
  })
})

describe('actions combine freely', () => {
  const on: Schedule = { ...DEFAULT_SCHEDULE, exerciseEnabled: true }
  const optional: ActionId[] = ['banar', 'estudiar', 'ejercicio']
  // Every one of the 8 combinations of shower, study and exercise.
  const combos = Array.from({ length: 8 }, (_, i) => optional.filter((_, bit) => i & (1 << bit)))

  test.each(combos)('each trait only follows its own action: %j', (...picked) => {
    const d = done('despertar', ...(picked as ActionId[]))
    const a = derive('10:00', d, on)
    expect(a.hair).toBe(d.has('banar') ? 'peinado' : 'despeinado')
    expect(a.flies).toBe(!d.has('banar'))
    expect(a.shine).toBe(d.has('banar'))
    expect(a.glasses).toBe(d.has('estudiar'))
    expect(a.body).toBe(d.has('ejercicio') ? 'musculoso' : 'debil')
    expect(a.face).toBe('despierto')
  })
})
