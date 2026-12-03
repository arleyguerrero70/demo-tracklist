import type { SupabaseClient } from '@supabase/supabase-js'
import { avatarFromRow, avatarToRow, type AvatarRow } from './row'
import type { AvatarSettings } from './settings'

const COLUMNS = 'hero, skin, hair, outfit'

// RLS guarantees a person can only read or write their own row.
export async function getAvatar(supabase: SupabaseClient, userId: string): Promise<AvatarSettings | null> {
  const { data, error } = await supabase
    .from('avatar_settings')
    .select(COLUMNS)
    .eq('user_id', userId)
    .maybeSingle<AvatarRow>()
  if (error) throw error
  return data ? avatarFromRow(data) : null
}

export async function saveAvatar(
  supabase: SupabaseClient,
  userId: string,
  settings: AvatarSettings,
): Promise<{ error: Error | null }> {
  const { error } = await supabase
    .from('avatar_settings')
    .upsert({ ...avatarToRow(userId, settings), updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
  return { error: error ? new Error(error.message) : null }
}
