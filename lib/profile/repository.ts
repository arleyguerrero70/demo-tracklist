import type { SupabaseClient } from '@supabase/supabase-js'
import { fromRow, toRow, type ProfileRow } from './row'
import type { Profile } from './validate'

const COLUMNS = 'display_name, gender, birth_date, primary_color'

// RLS guarantees a person can only read or write their own row.
export async function getProfile(supabase: SupabaseClient, userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select(COLUMNS)
    .eq('id', userId)
    .maybeSingle<ProfileRow>()
  if (error) throw error
  return data ? fromRow(data) : null
}

export async function saveProfile(
  supabase: SupabaseClient,
  userId: string,
  profile: Profile,
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from('profiles').upsert(toRow(userId, profile), { onConflict: 'id' })
  return { error: error ? new Error(error.message) : null }
}
