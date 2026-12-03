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

// Drag and drop: the dragged action takes the place of the one it was dropped on.
export function moveTo(order: readonly ActionId[], id: ActionId, overId: ActionId): ActionId[] {
  const from = order.indexOf(id)
  const to = order.indexOf(overId)
  if (from === -1 || to === -1 || from === to) return [...order]
  const next = [...order]
  next.splice(from, 1)
  next.splice(to, 0, id)
  return next
}
