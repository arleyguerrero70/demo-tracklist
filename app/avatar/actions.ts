'use server'

import { redirect } from 'next/navigation'
import { saveAvatar } from '@/lib/avatar/repository'
import { validateAvatarInput, type AvatarErrors, type AvatarInput } from '@/lib/avatar/settings'
import { getCurrentUser } from '@/lib/auth/session'
import { createClient } from '@/lib/supabase/server'

export type SaveAvatarState = {
  errors?: AvatarErrors
  formError?: string
}

function field(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === 'string' ? value : ''
}

// A Server Function is a public endpoint: check who is calling inside it.
export async function saveAvatarAction(_previous: SaveAvatarState, formData: FormData): Promise<SaveAvatarState> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const input: AvatarInput = {
    hero: field(formData, 'hero'),
    skin: field(formData, 'skin'),
    hair: field(formData, 'hair'),
    outfit: field(formData, 'outfit'),
  }
  const result = validateAvatarInput(input)
  if (!result.ok) return { errors: result.errors }

  const supabase = await createClient()
  const { error } = await saveAvatar(supabase, user.id, result.value)
  if (error) return { formError: 'No pudimos guardar tu avatar. Inténtalo de nuevo.' }

  redirect('/home')
}
