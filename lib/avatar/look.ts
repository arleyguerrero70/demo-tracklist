import { PALETTE, type AccentId } from '@/lib/theme/palette'
import type { AvatarSettings, HairId, SkinId } from './settings'

export const SKIN_COLORS: Record<SkinId, string> = {
  claro: '#f8d9bd',
  trigueno: '#f0c09a',
  canela: '#e3a878',
  moreno: '#b9784a',
  oscuro: '#7a4a2c',
}

export const HAIR_COLORS: Record<HairId, { base: string; highlight: string }> = {
  negro: { base: '#2a1f1a', highlight: '#5b5470' },
  castano: { base: '#5a3a1a', highlight: '#8a6238' },
  rubio: { base: '#c9892f', highlight: '#e8b85f' },
  canoso: { base: '#d9d3c4', highlight: '#f3efe4' },
  rojo: { base: '#c4242f', highlight: '#e0605a' },
}

export type HeroColors = {
  hood: string
  suit: string
  leg: string
  cape: string
  trim: string
  mask: string
  skin: string
  hair: string
  hairHighlight: string
}

const GOLD = '#e0b13a'
const NAVY = '#20284f'

// The set of colours used to draw the hero.
export function heroColors(settings: AvatarSettings, accent: AccentId): HeroColors {
  const who = {
    skin: SKIN_COLORS[settings.skin],
    hair: HAIR_COLORS[settings.hair].base,
    hairHighlight: HAIR_COLORS[settings.hair].highlight,
  }

  if (settings.outfit === 'original') {
    return settings.hero === 'masculino'
      ? { ...who, hood: '#b3202a', suit: '#9b1c24', leg: '#9b1c24', cape: GOLD, trim: GOLD, mask: GOLD }
      : { ...who, hood: '#2b4ea2', suit: '#c4242f', leg: '#2b4ea2', cape: '#1f3a82', trim: GOLD, mask: NAVY }
  }

  const { from, to } = PALETTE[accent]
  // Gold details would vanish on a gold suit, so that accent gets dark details.
  const goldSuit = accent === 'dorado'
  const trim = goldSuit ? PALETTE.dorado.onLight : GOLD
  const mask = goldSuit ? NAVY : settings.hero === 'masculino' ? GOLD : NAVY
  return settings.hero === 'masculino'
    ? { ...who, hood: from, suit: to, leg: to, cape: goldSuit ? PALETTE.dorado.onLight : GOLD, trim, mask }
    : { ...who, hood: to, suit: from, leg: to, cape: to, trim, mask }
}
