import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { getCurrentUser } from '@/lib/auth/session'
import { googleDefaults } from '@/lib/profile/google'
import { getProfile } from '@/lib/profile/repository'
import { DEFAULT_ACCENT } from '@/lib/theme/palette'
import { createClient } from '@/lib/supabase/server'
import { HelloForm, type HelloDefaults } from './HelloForm'

// Reads the session and the profile (runtime data), so it sits inside <Suspense>.
async function HelloContent() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  const saved = await getProfile(supabase, user.id)
  const google = googleDefaults({ email: user.email, metadata: user.metadata })

  // First visit: start from Google's data. Later visits: start from what was saved.
  const defaults: HelloDefaults = saved
    ? {
        displayName: saved.displayName,
        email: google.email,
        gender: saved.gender,
        birthDate: saved.birthDate ?? '',
        primaryColor: saved.primaryColor,
      }
    : {
        displayName: google.displayName,
        email: google.email,
        gender: 'prefiero_no_decir',
        birthDate: '',
        primaryColor: DEFAULT_ACCENT,
      }

  return <HelloForm defaults={defaults} />
}

export default function HelloPage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div className="diagonal-band" aria-hidden="true" />

      <header className="relative flex items-center justify-between px-5 pt-6">
        <span className="text-xl font-bold tracking-tight text-text">Demo Tracklist</span>
        <ThemeToggle />
      </header>

      <div className="h-16 shrink-0" aria-hidden="true" />

      <Suspense fallback={<div className="sheet mt-auto h-96" aria-hidden="true" />}>
        <HelloContent />
      </Suspense>
    </main>
  )
}
