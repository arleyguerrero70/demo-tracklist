'use client'

import { startTransition, useOptimistic, useState } from 'react'
import { RoomScene } from '@/components/avatar/RoomScene'
import { ACTION_LABELS } from '@/lib/actions/catalog'
import { applyToggle } from '@/lib/actions/done'
import { moveAction } from '@/lib/actions/order'
import type { HeroColors } from '@/lib/avatar/look'
import type { Hero } from '@/lib/avatar/settings'
import { DEFAULT_SCHEDULE, deriveAvatar, type ActionId } from '@/lib/avatar/state'
import { saveOrderAction, toggleActionAction } from './actions'

// The scene stays pinned at the top while the list scrolls under it, so the person
// always sees the hero react. Flipping a switch updates the screen at once (optimistic)
// and the server saves it in the background; if saving fails, the switch goes back.
export function HomeLive({
  hero,
  colors,
  nowIso,
  initialDone,
  actions: initialOrder,
}: {
  hero: Hero
  colors: HeroColors
  nowIso: string
  initialDone: ActionId[]
  actions: ActionId[]
}) {
  const [order, setOrder] = useState(initialOrder)
  const [editing, setEditing] = useState(false)
  const actions = order
  const [done, setOptimistic] = useOptimistic(
    initialDone,
    (current, change: { id: ActionId; value: boolean }) => applyToggle(current, change.id, change.value),
  )
  const state = deriveAvatar({ now: new Date(nowIso), schedule: DEFAULT_SCHEDULE, done: new Set(done) })
  // A new look (not a new minute) remounts the scene so it eases in.
  const lookKey = JSON.stringify(state, (key, value) => (key === 'dayKey' || key === 'meals' ? undefined : value))
  const count = actions.filter((id) => done.includes(id)).length

  // Moves apply on screen at once; the server keeps the latest order in the background.
  function move(id: ActionId, direction: -1 | 1) {
    const next = moveAction(order, id, direction)
    setOrder(next)
    startTransition(async () => {
      const form = new FormData()
      form.set('order', next.join(','))
      await saveOrderAction(form)
    })
  }

  function flip(id: ActionId) {
    const value = !done.includes(id)
    startTransition(async () => {
      setOptimistic({ id, value })
      const form = new FormData()
      form.set('action', id)
      form.set('done', String(value))
      await toggleActionAction(form)
    })
  }

  return (
    <>
      <div className="sticky top-0 z-10 -mx-6 bg-[var(--bg)] px-6 pb-3 pt-3">
        <div key={lookKey} className="scene-pop mx-auto w-[min(100%,calc(38dvh*4/3))]">
          <RoomScene
            hero={hero}
            colors={colors}
            state={state}
            label={state.phase === 'dormido' ? 'Tu avatar duerme en su cama' : 'Tu avatar en su habitación'}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold tracking-tight">Tareas de hoy</h2>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          aria-pressed={editing}
          className="btn-neu h-10 px-4 text-sm font-medium"
        >
          {editing ? 'Listo' : 'Ordenar'}
        </button>
      </div>
      <p className="mt-1 text-sm text-muted">
        {editing
          ? 'Usa las flechas para poner tus tareas en el orden de tu día.'
          : `${count} de ${actions.length} hechas. Sin culpas: mañana se vuelve a empezar.`}
      </p>
      <ul className="neu-card mt-4 divide-y divide-[color:color-mix(in_srgb,var(--text)_10%,transparent)] rounded-3xl px-5 py-2">
        {actions.map((id, index) => {
          const isDone = done.includes(id)
          const { title, hint } = ACTION_LABELS[id]
          return (
            <li key={id} className="flex items-center gap-4 py-4">
              <span aria-hidden="true" className="h-10 w-1 shrink-0 rounded-full bg-[var(--primary)]" />
              <div className="min-w-0 flex-1">
                <p className={`task-title text-lg font-semibold ${isDone ? 'text-muted line-through' : ''}`}>{title}</p>
                <p className="truncate text-xs text-muted">{hint}</p>
              </div>
              {editing ? (
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => move(id, -1)}
                    disabled={index === 0}
                    aria-label={`Subir ${title}`}
                    className="btn-neu grid size-10 place-items-center disabled:opacity-30"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => move(id, 1)}
                    disabled={index === actions.length - 1}
                    aria-label={`Bajar ${title}`}
                    className="btn-neu grid size-10 place-items-center disabled:opacity-30"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  role="switch"
                  aria-checked={isDone}
                  aria-label={title}
                  onClick={() => flip(id)}
                  className={`switch ${isDone ? 'switch-on' : ''}`}
                >
                  <span className="switch-knob" aria-hidden="true">{isDone ? '✓' : '✕'}</span>
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
