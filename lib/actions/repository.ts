import type { SupabaseClient } from '@supabase/supabase-js'
import type { ActionId } from '@/lib/avatar/state'
import { parseActionId } from './catalog'

// RLS guarantees a person can only read or write their own rows.
export async function getDoneActions(supabase: SupabaseClient, userId: string, day: string): Promise<Set<ActionId>> {
  const { data, error } = await supabase.from('daily_actions').select('action').eq('user_id', userId).eq('day', day)
  if (error) throw error
  const done = new Set<ActionId>()
  for (const row of data ?? []) {
    const id = parseActionId(row.action)
    if (id) done.add(id)
  }
  return done
}

export async function setActionDone(
  supabase: SupabaseClient,
  userId: string,
  day: string,
  action: ActionId,
  done: boolean,
): Promise<{ error: Error | null }> {
  const { error } = done
    ? await supabase.from('daily_actions').upsert({ user_id: userId, day, action }, { onConflict: 'user_id,day,action', ignoreDuplicates: true })
    : await supabase.from('daily_actions').delete().eq('user_id', userId).eq('day', day).eq('action', action)
  return { error: error ? new Error(error.message) : null }
}
