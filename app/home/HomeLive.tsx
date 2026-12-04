'use client'

import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { startTransition, useOptimistic, useState } from 'react'
import { RoomScene } from '@/components/avatar/RoomScene'
import { ACTION_LABELS, parseActionId } from '@/lib/actions/catalog'
import { applyToggle } from '@/lib/actions/done'
import { moveTo } from '@/lib/actions/order'
import type { HeroColors } from '@/lib/avatar/look'
import type { Hero } from '@/lib/avatar/settings'
import { DEFAULT_SCHEDULE, deriveAvatar, type ActionId } from '@/lib/avatar/state'
import { saveOrderAction, toggleActionAction } from './actions'

// Rows only move up and down.
const verticalOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 })

function Task({ id, isDone, onFlip }: { id: ActionId; isDone: boolean; onFlip: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const { title, hint } = ACTION_LABELS[id]
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`task-row flex items-center gap-4 py-4 ${isDragging ? 'task-lifted' : ''}`}
      {...attributes}
      {...listeners}
    >
      {/* Hint that the row can be moved: the whole row is the handle (hold to drag). */}
      <svg className="-mr-2 shrink-0 text-muted" width="14" height="22" viewBox="0 0 14 22" fill="currentColor" aria-hidden="true">
        <circle cx="3.5" cy="4" r="1.8" /><circle cx="10.5" cy="4" r="1.8" />
        <circle cx="3.5" cy="11" r="1.8" /><circle cx="10.5" cy="11" r="1.8" />
        <circle cx="3.5" cy="18" r="1.8" /><circle cx="10.5" cy="18" r="1.8" />
      </svg>
      <span aria-hidden="true" className="h-10 w-1 shrink-0 rounded-full bg-[var(--primary)]" />
      <div className="min-w-0 flex-1">
        <p className={`task-title text-lg font-semibold ${isDone ? 'text-muted line-through' : ''}`}>{title}</p>
        <p className="truncate text-xs text-muted">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={isDone}
        aria-label={title}
        onClick={onFlip}
        // Keyboard users lift a row with Space on the row itself, not on its switch.
        onKeyDown={(e) => e.stopPropagation()}
        className={`switch ${isDone ? 'switch-on' : ''}`}
      >
        <span className="switch-knob" aria-hidden="true">{isDone ? '✓' : '✕'}</span>
      </button>
    </li>
  )
}

// The scene stays pinned at the top while the list scrolls under it, so the person
// always sees the hero react. Flipping a switch updates the screen at once (optimistic)
// and the server saves it in the background; if saving fails, the switch goes back.
// Holding a row for a moment (mouse or finger) lets you drag it to a new place.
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
  const [done, setOptimistic] = useOptimistic(
    initialDone,
    (current, change: { id: ActionId; value: boolean }) => applyToggle(current, change.id, change.value),
  )
  const state = deriveAvatar({ now: new Date(nowIso), schedule: DEFAULT_SCHEDULE, done: new Set(done) })
  // A new look (not a new minute) remounts the scene so it eases in.
  const lookKey = JSON.stringify(state, (key, value) => (key === 'dayKey' || key === 'meals' ? undefined : value))
  const count = order.filter((id) => done.includes(id)).length

  // A short hold starts the drag, so a quick tap still flips the switch and a swipe still scrolls.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { delay: 250, tolerance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function onDragEnd({ active, over }: DragEndEvent) {
    const id = parseActionId(active.id)
    const overId = over ? parseActionId(over.id) : null
    if (!id || !overId) return
    const next = moveTo(order, id, overId)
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

      <h2 className="mt-4 text-xl font-bold tracking-tight">Tareas de hoy</h2>
      <p className="mt-1 text-sm text-muted">
        {count} de {order.length} hechas. Mantén presionada una tarea para moverla.
      </p>
      <DndContext id="daily-tasks" sensors={sensors} collisionDetection={closestCenter} modifiers={[verticalOnly]} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ul className="neu-card mt-4 divide-y divide-[color:color-mix(in_srgb,var(--text)_10%,transparent)] rounded-3xl px-5 py-2">
            {order.map((id) => (
              <Task key={id} id={id} isDone={done.includes(id)} onFlip={() => flip(id)} />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </>
  )
}
