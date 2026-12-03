import type { HeroColors } from '@/lib/avatar/look'
import type { AvatarLook } from '@/lib/avatar/previews'
import type { Hero } from '@/lib/avatar/settings'
import { heroMarkup } from '@/lib/avatar/svg'

// The markup comes from our own fixed colour tables and enums, never from user text
// (see lib/avatar/svg.ts), so injecting it is safe. The extra top room is for the
// hair tuft, which rises above the head in the morning.
export function HeroAvatar({
  hero,
  colors,
  look,
  label,
}: {
  hero: Hero
  colors: HeroColors
  look: AvatarLook
  label: string
}) {
  return (
    <svg
      viewBox="0 -14 200 264"
      role="img"
      aria-label={label}
      className="h-full w-full"
      dangerouslySetInnerHTML={{ __html: heroMarkup(hero, colors, look) }}
    />
  )
}
