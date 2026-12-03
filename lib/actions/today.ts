import { DEFAULT_SCHEDULE, deriveAvatar, type Schedule } from '@/lib/avatar/state'

// The avatar's day starts at wake-up time, so at 03:00 "today" is still yesterday.
export function currentDayKey(now: Date, schedule: Schedule = DEFAULT_SCHEDULE): string {
  return deriveAvatar({ now, schedule, done: new Set() }).dayKey
}
