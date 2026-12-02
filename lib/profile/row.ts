import { DEFAULT_ACCENT, isAccentId } from '@/lib/theme/palette'
import { GENDERS, type Gender, type Profile } from './validate'

// Shape of a row in public.profiles (see supabase/migrations).
export type ProfileRow = {
  display_name: string
  gender: string
  birth_date: string | null
  primary_color: string
}

export function fromRow(row: ProfileRow): Profile {
  return {
    displayName: row.display_name,
    gender: (GENDERS as readonly string[]).includes(row.gender) ? (row.gender as Gender) : 'prefiero_no_decir',
    birthDate: row.birth_date,
    primaryColor: isAccentId(row.primary_color) ? row.primary_color : DEFAULT_ACCENT,
  }
}

export function toRow(userId: string, profile: Profile): ProfileRow & { id: string } {
  return {
    id: userId,
    display_name: profile.displayName,
    gender: profile.gender,
    birth_date: profile.birthDate,
    primary_color: profile.primaryColor,
  }
}
