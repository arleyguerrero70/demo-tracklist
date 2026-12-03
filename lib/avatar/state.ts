// Pure rules that turn "what time is it" and "what did the person confirm today"
// into how the avatar looks. No UI and no database here, so it is easy to test.

export const ACTION_IDS = ['despertar', 'banar', 'desayuno', 'almuerzo', 'cena', 'estudiar', 'ejercicio'] as const
export type ActionId = (typeof ACTION_IDS)[number]
export type MealId = 'desayuno' | 'almuerzo' | 'cena'

const MEAL_IDS: readonly MealId[] = ['desayuno', 'almuerzo', 'cena']

export type Schedule = {
  timeZone: string
  wakeTime: string
  bedTime: string
  mealTimes: Record<MealId, string>
  exerciseEnabled: boolean
}

// 22:00 to 06:00 is 8 hours of sleep; adults need 7 or more (AASM/SRS consensus).
export const DEFAULT_SCHEDULE: Schedule = {
  timeZone: 'America/Bogota',
  wakeTime: '06:00',
  bedTime: '22:00',
  mealTimes: { desayuno: '09:00', almuerzo: '13:30', cena: '19:00' },
  exerciseEnabled: false,
}

export function parseClock(value: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value)
  return match ? Number(match[1]) * 60 + Number(match[2]) : null
}

function clockOrThrow(value: string): number {
  const minutes = parseClock(value)
  if (minutes === null) throw new Error(`Invalid clock time: ${value}`)
  return minutes
}

// Local calendar date and minutes after midnight in the given time zone.
function localParts(now: Date, timeZone: string): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00'
  return { date: `${get('year')}-${get('month')}-${get('day')}`, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

function previousDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10)
}

export type AvatarInput = { now: Date; schedule: Schedule; done: ReadonlySet<ActionId> }

export type MealSlot = { id: MealId; time: string; status: 'hecha' | 'pendiente' | 'vencida' }

export type AvatarState = {
  // The avatar's day runs from wake-up time to the next wake-up time.
  dayKey: string
  phase: 'despierto' | 'dormido'
  face: 'dormido' | 'somnoliento' | 'despierto'
  hair: 'despeinado' | 'peinado'
  eyeGunk: boolean
  breath: 'mala' | 'buena'
  belly: 'tripas' | 'satisfecho'
  body: 'debil' | 'normal' | 'musculoso'
  glasses: boolean
  flies: boolean
  shine: boolean
  // Where the antifaz is: on the forehead (asleep), pushed into messy hair, or over the eyes.
  mask: 'frente' | 'cabello' | 'puesta'
  meals: MealSlot[]
}

export function deriveAvatar({ now, schedule, done }: AvatarInput): AvatarState {
  const wake = clockOrThrow(schedule.wakeTime)
  const bed = clockOrThrow(schedule.bedTime)
  const local = localParts(now, schedule.timeZone)
  const m = local.minutes

  const asleep = m >= bed || m < wake
  const dayKey = m >= wake ? local.date : previousDate(local.date)

  const meals: MealSlot[] = MEAL_IDS.map((id) => {
    const time = schedule.mealTimes[id]
    const status = done.has(id) ? 'hecha' : m >= clockOrThrow(time) ? 'vencida' : 'pendiente'
    return { id, time, status }
  })

  // Hungry from wake-up until breakfast is confirmed; later meals only once their time has passed.
  const firstUndone = meals.findIndex((meal) => meal.status !== 'hecha')
  const hungry = firstUndone !== -1 && (firstUndone === 0 || meals[firstUndone].status === 'vencida')

  // While asleep the avatar is always tidy; the morning mess starts when the day does.
  const clean = asleep || done.has('banar')
  const body = !schedule.exerciseEnabled ? 'normal' : done.has('ejercicio') ? 'musculoso' : 'debil'

  return {
    dayKey,
    phase: asleep ? 'dormido' : 'despierto',
    face: asleep ? 'dormido' : done.has('despertar') ? 'despierto' : 'somnoliento',
    hair: clean ? 'peinado' : 'despeinado',
    eyeGunk: !clean,
    breath: clean ? 'buena' : 'mala',
    belly: !asleep && hungry ? 'tripas' : 'satisfecho',
    body,
    glasses: !asleep && done.has('estudiar'),
    flies: !asleep && !clean,
    shine: !asleep && clean,
    mask: asleep ? 'frente' : clean ? 'puesta' : 'cabello',
    meals,
  }
}

// What the person can confirm right now.
export function availableActions({ now, schedule, done }: AvatarInput): ActionId[] {
  const state = deriveAvatar({ now, schedule, done })
  if (state.phase === 'dormido') return []
  if (!done.has('despertar')) return ['despertar']
  return ACTION_IDS.filter((id) => id !== 'despertar' && (id !== 'ejercicio' || schedule.exerciseEnabled))
}
