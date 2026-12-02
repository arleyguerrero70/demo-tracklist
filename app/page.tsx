import { Suspense } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { createClient } from '@/lib/supabase/server'

// Reading the session needs cookies (runtime data), so it lives in a
// component wrapped in <Suspense>; the header and layout stay static.
async function Account() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const email = typeof data?.claims?.email === 'string' ? data.claims.email : null
  return email ? <p className="mt-2 text-muted">{email}</p> : null
}

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col px-6 pt-6">
      <header className="flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight">Demo Tracklist</span>
        <ThemeToggle />
      </header>
      <section className="flex flex-1 flex-col justify-center">
        <h1 className="text-3xl font-bold tracking-tight">Sesión iniciada</h1>
        <Suspense fallback={null}>
          <Account />
        </Suspense>
        <p className="mt-6 max-w-[34ch] text-muted">
          Aquí irá tu perfil y tus misiones de hoy.
        </p>
        <form action="/auth/signout" method="post" className="mt-8">
          <button type="submit" className="btn-neu h-12 px-6 text-sm font-medium">
            Cerrar sesión
          </button>
        </form>
      </section>
    </main>
  )
}
