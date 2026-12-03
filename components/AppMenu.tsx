'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'

const svg = (children: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const ICONS = {
  profile: svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  avatar: svg(<><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></>),
  logout: svg(<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></>),
}

const LINKS = [
  { href: '/hello', label: 'Editar mi perfil', icon: ICONS.profile },
  { href: '/avatar', label: 'Personalizar mi avatar', icon: ICONS.avatar },
] as const

// Desktop: three icon buttons in the header (the name shows as a tooltip and to screen
// readers). Mobile: one hamburger that opens a panel with the same three actions.
export function AppMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      {/* Desktop */}
      <div className="hidden items-center gap-3 md:flex">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-label={l.label} title={l.label} className="btn-neu grid size-11 place-items-center">
            {l.icon}
          </Link>
        ))}
        <form action="/auth/signout" method="post">
          <button type="submit" aria-label="Cerrar sesión" title="Cerrar sesión" className="btn-neu grid size-11 place-items-center">
            {ICONS.logout}
          </button>
        </form>
      </div>

      {/* Mobile */}
      <button
        type="button"
        className="btn-neu grid size-11 place-items-center md:hidden"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="app-menu-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {svg(open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />)}
      </button>
      {open && (
        <div
          id="app-menu-panel"
          className="neu-card absolute right-0 top-14 z-30 w-64 rounded-2xl border border-[color:color-mix(in_srgb,var(--text)_10%,transparent)] p-2 md:hidden"
        >
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium text-[var(--primary)]">
              {l.icon}
              {l.label}
            </Link>
          ))}
          <form action="/auth/signout" method="post">
            <button type="submit" className="flex h-12 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-[var(--primary)]">
              {ICONS.logout}
              Cerrar sesión
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
