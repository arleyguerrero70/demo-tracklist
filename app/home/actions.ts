'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { parseActionId } from '@/lib/actions/catalog'
import { setActionDone } from '@/lib/actions/repository'
import { currentDayKey } from '@/lib/actions/today'
import { getCurrentUser } from '@/lib/auth/session'
import { createClient } from '@/lib/supabase/server'

// A Server Function is a public endpoint: check who is calling inside it.
// The day always comes from the server clock, never from the form.
export async function toggleActionAction(formData: FormData): Promise<void> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const action = parseActionId(formData.get('action'))
  if (!action) return

  const supabase = await createClient()
  await setActionDone(supabase, user.id, currentDayKey(new Date()), action, formData.get('done') === 'true')
  revalidatePath('/hoy')
  revalidatePath('/home')
}
