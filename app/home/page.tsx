import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import { AccentSync } from '@/components/AccentSync'
import { RoomScene } from '@/components/avatar/RoomScene'
import { HomeSkeleton } from '@/components/HomeSkeleton'
import { ThemeToggle } from '@/components/ThemeToggle'
import { getCurrentUser } from '@/lib/auth/session'
import { getDoneActions } from '@/lib/actions/repository'
import { currentDayKey } from '@/lib/actions/today'
import { getAvatar } from '@/lib/avatar/repository'
import { heroColors } from '@/lib/avatar/look'
import { defaultAvatarSettings } from '@/lib/avatar/settings'
import { DEFAULT_SCHEDULE, deriveAvatar } from '@/lib/avatar/state'
import { getProfile } from '@/lib/profile/repository'
import { createClient } from '@/lib/supabase/server'

// Needs the session and the profile (runtime data), so it lives inside <Suspense>.
// Someone without a profile yet goes to /hello first.
async function Welcome() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  const profile = await getProfile(supabase, user.id)
  if (!profile) redirect('/hello')

  const settings = (await getAvatar(supabase, user.id)) ?? defaultAvatarSettings(profile.gender)
  // The avatar follows the clock and what the person confirmed today.
  const now = new Date()
  const done = await getDoneActions(supabase, user.id, currentDayKey(now))
  const state = deriveAvatar({ now, schedule: DEFAULT_SCHEDULE, done })

  return (
    <>
      <AccentSync accent={profile.primaryColor} />
      <RoomScene
        hero={settings.hero}
        colors={heroColors(settings, profile.primaryColor)}
        state={state}
        label={state.phase === 'dormido' ? 'Tu avatar duerme en su cama' : 'Tu avatar en su habitación'}
      />
      <div className="mt-6" />
      <h1 className="text-3xl font-bold tracking-tight">Hola, {profile.displayName}</h1>
      <p className="mt-6 max-w-[34ch] text-muted">Confirma lo mínimo del día en «Tareas de hoy» y mira cómo cambia tu avatar.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/hoy" className="btn-primary inline-flex h-12 items-center px-6 text-sm font-semibold">
          Tareas de hoy
        </Link>
        <Link href="/hello" className="btn-neu inline-flex h-12 items-center px-6 text-sm font-medium">
          Editar mis datos
        </Link>
        <form action="/auth/signout" method="post">
          <button type="submit" className="btn-neu h-12 px-6 text-sm font-medium">
            Cerrar sesión
          </button>
        </form>
      </div>
    </>
  )
}

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-6 pt-6">
      <header className="flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight">Demo Tracklist</span>
        <ThemeToggle />
      </header>
      <div className="mt-3 flex justify-end">
        <Link href="/avatar" className="btn-neu inline-flex h-10 items-center px-4 text-sm font-medium">
          Personalizar mi avatar
        </Link>
      </div>
      <section className="flex flex-1 flex-col justify-center pb-8">
        <Suspense fallback={<HomeSkeleton />}>
          <Welcome />
        </Suspense>
      </section>
    </main>
  )
}
