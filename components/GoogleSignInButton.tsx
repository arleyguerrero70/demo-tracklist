'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function GoogleSignInButton() {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  async function signIn() {
    setBusy(true)
    setFailed(false)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    // On success the browser leaves for Google, so we only handle the failure.
    if (error) {
      setFailed(true)
      setBusy(false)
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={signIn}
        disabled={busy}
        className="btn-primary flex h-14 w-full items-center justify-center gap-3 text-[15px] font-medium disabled:opacity-70"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-white" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
        </span>
        {busy ? 'Conectando…' : 'Continuar con Google'}
      </button>
      {failed && (
        <p role="alert" className="mt-3 text-center text-sm text-red-400">
          No pudimos iniciar sesión. Inténtalo de nuevo.
        </p>
      )}
    </div>
  )
}
