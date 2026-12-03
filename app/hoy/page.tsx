import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import { AccentSync } from '@/components/AccentSync'
import { Skeleton } from '@/components/Skeleton'
import { ThemeToggle } from '@/components/ThemeToggle'
import { ACTION_LABELS, visibleActions } from '@/lib/actions/catalog'
import { getDoneActions } from '@/lib/actions/repository'
import { currentDayKey } from '@/lib/actions/today'
import { getCurrentUser } from '@/lib/auth/session'
import { DEFAULT_SCHEDULE } from '@/lib/avatar/state'
import { getProfile } from '@/lib/profile/repository'
import { createClient } from '@/lib/supabase/server'
import { toggleActionAction } from './actions'

async function Checklist() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const supabase = await createClient()
  const profile = await getProfile(supabase, user.id)
  if (!profile) redirect('/hello')

  const day = currentDayKey(new Date())
  const done = await getDoneActions(supabase, user.id, day)
  const actions = visibleActions(DEFAULT_SCHEDULE)
  const count = actions.filter((id) => done.has(id)).length

  return (
    <>
      <AccentSync accent={profile.primaryColor} />
      <p className="text-sm text-muted">
        {count} de {actions.length} hechas hoy
      </p>
      <ul className="neu-card mt-4 divide-y divide-[color:color-mix(in_srgb,var(--text)_10%,transparent)] rounded-3xl px-5 py-2">
        {actions.map((id) => {
          const isDone = done.has(id)
          const { title, hint } = ACTION_LABELS[id]
          return (
            <li key={id}>
              <form action={toggleActionAction} className="flex items-center gap-4 py-4">
                <span aria-hidden="true" className="h-10 w-1 shrink-0 rounded-full bg-[var(--primary)]" />
                <div className="min-w-0 flex-1">
                  <p className={`text-lg font-semibold ${isDone ? 'text-muted line-through' : ''}`}>{title}</p>
                  <p className="truncate text-xs text-muted">{hint}</p>
                </div>
                <input type="hidden" name="action" value={id} />
                <input type="hidden" name="done" value={String(!isDone)} />
                <button
                  type="submit"
                  role="switch"
                  aria-checked={isDone}
                  aria-label={title}
                  className={`switch ${isDone ? 'switch-on' : ''}`}
                >
                  <span className="switch-knob" aria-hidden="true">{isDone ? '✓' : '✕'}</span>
                </button>
              </form>
            </li>
          )
        })}
      </ul>
    </>
  )
}

function ChecklistSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Cargando" className="space-y-4">
      <Skeleton className="h-4 w-32 rounded-md" />
      <div className="space-y-5 rounded-3xl px-5 py-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-10 w-1 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-2/3 rounded-md" />
              <Skeleton className="h-3 w-1/2 rounded-md" />
            </div>
            <Skeleton className="h-8 w-14 rounded-full" />
          </div>
        ))}
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  )
}

export default function HoyPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-6 pb-10 pt-6">
      <header className="flex items-center justify-between">
        <Link href="/home" className="text-sm font-medium text-muted">← Inicio</Link>
        <ThemeToggle />
      </header>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Tareas de hoy</h1>
      <p className="mt-2 max-w-[40ch] text-muted">Lo mínimo del día. Sin culpas: mañana se vuelve a empezar.</p>
      <section className="mt-6">
        <Suspense fallback={<ChecklistSkeleton />}>
          <Checklist />
        </Suspense>
      </section>
    </main>
  )
}
