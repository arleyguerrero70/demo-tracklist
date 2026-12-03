import type { Gender } from '@/lib/profile/validate'

export const HEROES = ['masculino', 'femenino'] as const
export const SKIN_IDS = ['claro', 'trigueno', 'canela', 'moreno', 'oscuro'] as const
export const HAIR_IDS = ['negro', 'castano', 'rubio', 'canoso', 'rojo'] as const
// "original" keeps the classic hero colours; "mi_color" uses the person's main colour.
export const OUTFITS = ['original', 'mi_color'] as const

export type Hero = (typeof HEROES)[number]
export type SkinId = (typeof SKIN_IDS)[number]
export type HairId = (typeof HAIR_IDS)[number]
export type Outfit = (typeof OUTFITS)[number]

export type AvatarSettings = { hero: Hero; skin: SkinId; hair: HairId; outfit: Outfit }
export type AvatarInput = { hero: string; skin: string; hair: string; outfit: string }
export type AvatarErrors = Partial<Record<keyof AvatarInput, string>>

export const DEFAULT_AVATAR: AvatarSettings = { hero: 'masculino', skin: 'trigueno', hair: 'negro', outfit: 'original' }

// The hero starts from the profile gender but the person is free to change it.
export function defaultAvatarSettings(gender: Gender): AvatarSettings {
  return { ...DEFAULT_AVATAR, hero: gender === 'mujer' ? 'femenino' : 'masculino' }
}

const includes = (list: readonly string[], value: string) => list.includes(value)

export function validateAvatarInput(
  input: AvatarInput,
): { ok: true; value: AvatarSettings } | { ok: false; errors: AvatarErrors } {
  const errors: AvatarErrors = {}
  const message = 'Elige una de las opciones disponibles.'
  if (!includes(HEROES, input.hero)) errors.hero = message
  if (!includes(SKIN_IDS, input.skin)) errors.skin = message
  if (!includes(HAIR_IDS, input.hair)) errors.hair = message
  if (!includes(OUTFITS, input.outfit)) errors.outfit = message
  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, value: input as AvatarSettings }
}
