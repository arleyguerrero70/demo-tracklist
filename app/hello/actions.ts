'use server'

import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth/session'
import { destinationAfterHello } from '@/lib/profile/next-step'
import { saveProfile } from '@/lib/profile/repository'
import { validateProfileInput, type ProfileErrors, type ProfileInput } from '@/lib/profile/validate'
import { createClient } from '@/lib/supabase/server'

export type SaveState = {
  values?: ProfileInput
  errors?: ProfileErrors
  formError?: string
}

function field(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === 'string' ? value : ''
}

// A Server Function is a public endpoint: check who is calling inside it.
export async function saveProfileAction(_previous: SaveState, formData: FormData): Promise<SaveState> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const input: ProfileInput = {
    displayName: field(formData, 'displayName'),
    gender: field(formData, 'gender'),
    birthDate: field(formData, 'birthDate'),
    primaryColor: field(formData, 'primaryColor'),
  }

  const result = validateProfileInput(input, new Date())
  if (!result.ok) return { values: input, errors: result.errors }

  const supabase = await createClient()
  const { error } = await saveProfile(supabase, user.id, result.value)
  if (error) return { values: input, formError: 'No pudimos guardar tus datos. Inténtalo de nuevo.' }

  redirect(destinationAfterHello(field(formData, 'next')))
}
