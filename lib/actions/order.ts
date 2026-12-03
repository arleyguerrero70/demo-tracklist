import { parseActionId } from './catalog'
import type { ActionId } from '@/lib/avatar/state'

// The order is the person's; which actions exist is not. So a saved order is only a
// preference: unknown or repeated ids are dropped and new actions go to the end.
export function normalizeOrder(saved: readonly string[] | null, visible: readonly ActionId[]): ActionId[] {
  const allowed = new Set<ActionId>(visible)
  const result: ActionId[] = []
  for (const raw of saved ?? []) {
    const id = parseActionId(raw)
    if (id && allowed.has(id) && !result.includes(id)) result.push(id)
  }
  for (const id of visible) if (!result.includes(id)) result.push(id)
  return result
}

export function moveAction(order: readonly ActionId[], id: ActionId, direction: -1 | 1): ActionId[] {
  const from = order.indexOf(id)
  const to = from + direction
  if (from === -1 || to < 0 || to >= order.length) return [...order]
  const next = [...order]
  ;[next[from], next[to]] = [next[to], next[from]]
  return next
}
