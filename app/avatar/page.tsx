import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { AccentSync } from '@/components/AccentSync'
import { SheetSkeleton } from '@/components/SheetSkeleton'
import { ThemeToggle } from '@/components/ThemeToggle'
import { getAvatar } from '@/lib/avatar/repository'
import { defaultAvatarSettings } from '@/lib/avatar/settings'
import { getCurrentUser } from '@/lib/auth/session'
import { getProfile } from '@/lib/profile/repository'
import { createClient } from '@/lib/supabase/server'
import { AvatarForm } from './AvatarForm'

// Reads the session, the profile and the saved avatar (runtime data), so it sits inside <Suspense>.
async function AvatarContent() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  const profile = await getProfile(supabase, user.id)
  if (!profile) redirect('/hello')

  // First visit: the hero starts from the profile gender. Later visits: what was saved.
  const saved = await getAvatar(supabase, user.id)
  const defaults = saved ?? defaultAvatarSettings(profile.gender)

  return (
    <>
      <AccentSync accent={profile.primaryColor} />
      <AvatarForm defaults={defaults} accent={profile.primaryColor} />
    </>
  )
}

export default function AvatarPage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div className="diagonal-band" aria-hidden="true" />

      <header className="relative flex items-center justify-between px-5 pt-6">
        <span className="text-xl font-bold tracking-tight text-text">Demo Tracklist</span>
        <ThemeToggle />
      </header>

      <div className="h-10 shrink-0" aria-hidden="true" />

      <Suspense fallback={<SheetSkeleton variant="avatar" />}>
        <AvatarContent />
      </Suspense>
    </main>
  )
}
