import { Suspense } from 'react'
import { GoogleSignInButton } from '@/components/GoogleSignInButton'
import { ThemeToggle } from '@/components/ThemeToggle'

// searchParams is runtime data, so it is read inside <Suspense>: the rest of
// the page stays static and only this message waits for the request.
async function LoginError({ searchParams }: { searchParams: PageProps<'/login'>['searchParams'] }) {
  const { error } = await searchParams
  if (!error) return null
  return (
    <p role="alert" className="mt-3 text-center text-sm text-red-400">
      No pudimos completar el inicio de sesión. Inténtalo de nuevo.
    </p>
  )
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div className="diagonal-band" aria-hidden="true" />

      <header className="relative flex items-center justify-between px-5 pt-6">
        <span className="text-xl font-bold tracking-tight text-text">Demo Tracklist</span>
        <ThemeToggle />
      </header>

      {/* Empty on purpose: this space is for the character and room later. */}
      <div className="flex-1" aria-hidden="true" />

      <div className="sheet relative mx-auto w-full max-w-md px-6 pb-6 pt-8">
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-text">
          Bienvenido a tu aventura
        </h1>
        <p className="mt-2 mb-7 text-[15px] leading-relaxed text-muted">
          Inicia sesión y comprométete hoy con tu primer ticket.
        </p>

        <GoogleSignInButton />
        <Suspense fallback={null}>
          <LoginError searchParams={searchParams} />
        </Suspense>
        <footer className="mt-8 text-center text-xs text-muted">Vibecodeado por Arlo</footer>
      </div>
    </main>
  )
}
