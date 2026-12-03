import type { HeroColors } from '@/lib/avatar/look'
import { sceneMarkup } from '@/lib/avatar/scene'
import type { Hero } from '@/lib/avatar/settings'
import type { AvatarState } from '@/lib/avatar/state'

// The markup comes from our own fixed colour tables and enums (see lib/avatar/svg.ts
// and room.ts), never from user text, so injecting it is safe.
export function RoomScene({
  hero,
  colors,
  state,
  label,
}: {
  hero: Hero
  colors: HeroColors
  state: AvatarState
  label: string
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={label}
      className="aspect-[4/3] w-full overflow-hidden rounded-2xl"
      dangerouslySetInnerHTML={{ __html: sceneMarkup(hero, colors, state) }}
    />
  )
}
