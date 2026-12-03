import { DEFAULT_AVATAR, HAIR_IDS, HEROES, OUTFITS, SKIN_IDS, type AvatarSettings } from './settings'

// Shape of a row in public.avatar_settings (see supabase/migrations).
export type AvatarRow = { hero: string; skin: string; hair: string; outfit: string }

function pick<T extends string>(list: readonly T[], value: string, fallback: T): T {
  return (list as readonly string[]).includes(value) ? (value as T) : fallback
}

export function avatarFromRow(row: AvatarRow): AvatarSettings {
  return {
    hero: pick(HEROES, row.hero, DEFAULT_AVATAR.hero),
    skin: pick(SKIN_IDS, row.skin, DEFAULT_AVATAR.skin),
    hair: pick(HAIR_IDS, row.hair, DEFAULT_AVATAR.hair),
    outfit: pick(OUTFITS, row.outfit, DEFAULT_AVATAR.outfit),
  }
}

export function avatarToRow(userId: string, settings: AvatarSettings): AvatarRow & { user_id: string } {
  return { user_id: userId, ...settings }
}
