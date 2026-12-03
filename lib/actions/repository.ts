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

export async function getActionOrder(supabase: SupabaseClient, userId: string): Promise<string[] | null> {
  const { data, error } = await supabase.from('action_order').select('ids').eq('user_id', userId).maybeSingle<{ ids: string[] }>()
  if (error) throw error
  return data?.ids ?? null
}

export async function saveActionOrder(
  supabase: SupabaseClient,
  userId: string,
  ids: ActionId[],
): Promise<{ error: Error | null }> {
  const { error } = await supabase
    .from('action_order')
    .upsert({ user_id: userId, ids, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
  return { error: error ? new Error(error.message) : null }
}
