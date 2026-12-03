import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { AccentSync } from '@/components/AccentSync'
import { AppMenu } from '@/components/AppMenu'
import { HomeSkeleton } from '@/components/HomeSkeleton'
import { ThemeToggle } from '@/components/ThemeToggle'
import { visibleActions } from '@/lib/actions/catalog'
import { normalizeOrder } from '@/lib/actions/order'
import { getActionOrder, getDoneActions } from '@/lib/actions/repository'
import { currentDayKey } from '@/lib/actions/today'
import { getCurrentUser } from '@/lib/auth/session'
import { getAvatar } from '@/lib/avatar/repository'
import { heroColors } from '@/lib/avatar/look'
import { defaultAvatarSettings } from '@/lib/avatar/settings'
import { DEFAULT_SCHEDULE } from '@/lib/avatar/state'
import { getProfile } from '@/lib/profile/repository'
import { createClient } from '@/lib/supabase/server'
import { HomeLive } from './HomeLive'

// Needs the session and the profile (runtime data), so it lives inside <Suspense>.
// Someone without a profile yet goes to /hello first.
async function Welcome() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  const profile = await getProfile(supabase, user.id)
  if (!profile) redirect('/hello')

  const settings = (await getAvatar(supabase, user.id)) ?? defaultAvatarSettings(profile.gender)
  const now = new Date()
  const [done, savedOrder] = await Promise.all([
    getDoneActions(supabase, user.id, currentDayKey(now)),
    getActionOrder(supabase, user.id),
  ])

  return (
    <>
      <AccentSync accent={profile.primaryColor} />
      <h1 className="mt-5 text-2xl font-bold tracking-tight">Hola, {profile.displayName}</h1>
      <HomeLive
        hero={settings.hero}
        colors={heroColors(settings, profile.primaryColor)}
        nowIso={now.toISOString()}
        initialDone={[...done]}
        actions={normalizeOrder(savedOrder, visibleActions(DEFAULT_SCHEDULE))}
      />
    </>
  )
}

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-6 pt-6">
      <header className="flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight">Demo Tracklist</span>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <AppMenu />
        </div>
      </header>
      <section className="flex flex-1 flex-col pb-10">
        <Suspense fallback={<HomeSkeleton />}>
          <Welcome />
        </Suspense>
      </section>
    </main>
  )
}
