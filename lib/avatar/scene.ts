import type { HeroColors } from './look'
import { roomMarkup } from './room'
import type { Hero } from './settings'
import type { AvatarState } from './state'
import { heroMarkup, headMarkup } from './svg'

// The whole scene (room + hero) for a 400×300 viewBox, driven by the engine's state.
// Asleep: only the head shows on the pillow, the body is under the blanket.
// Awake: the hero stands next to the bed.
export function sceneMarkup(hero: Hero, colors: HeroColors, state: AvatarState): string {
  const asleep = state.phase === 'dormido'
  const sleeper = asleep
    ? `<g id="sleeping-head" transform="translate(28 154) scale(.38)"><g class="anim-breathe">${headMarkup(hero, colors, state)}</g></g>` +
      `<text class="anim-zzz" x="96" y="160" font-family="Poppins, sans-serif" font-weight="700" font-size="16" fill="#1b1b2b">Zzz</text>`
    : ''
  const standing = asleep
    ? ''
    : `<g id="standing" transform="translate(198 164) scale(.52)"><g class="anim-bob">${heroMarkup(hero, colors, state)}</g></g>`
  return roomMarkup({ bed: state.bed, room: state.room, sleeper }) + standing
}
