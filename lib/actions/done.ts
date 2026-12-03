import type { ActionId } from '@/lib/avatar/state'

// The list of confirmed actions after one switch is flipped. Pure, so the screen can
// show the change instantly while the server saves it.
export function applyToggle(done: readonly ActionId[], id: ActionId, value: boolean): ActionId[] {
  const rest = done.filter((x) => x !== id)
  return value ? [...rest, id] : rest
}
