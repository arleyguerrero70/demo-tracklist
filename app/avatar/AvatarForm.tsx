'use client'

import { useActionState, useState } from 'react'
import { HeroAvatar } from '@/components/avatar/HeroAvatar'
import { heroColors } from '@/lib/avatar/look'
import { PREVIEW_MORNING, PREVIEW_READY } from '@/lib/avatar/previews'
import {
  HAIR_IDS,
  HEROES,
  OUTFITS,
  SKIN_IDS,
  type AvatarSettings,
  type HairId,
  type Hero,
  type Outfit,
  type SkinId,
} from '@/lib/avatar/settings'
import { HAIR_COLORS, SKIN_COLORS } from '@/lib/avatar/look'
import type { AccentId } from '@/lib/theme/palette'
import { saveAvatarAction, type SaveAvatarState } from './actions'

const HERO_LABELS: Record<Hero, string> = { masculino: 'Masculino', femenino: 'Femenino' }
const SKIN_LABELS: Record<SkinId, string> = {
  claro: 'Claro',
  trigueno: 'Trigueño',
  canela: 'Canela',
  moreno: 'Moreno',
  oscuro: 'Oscuro',
}
const HAIR_LABELS: Record<HairId, string> = {
  negro: 'Negro',
  castano: 'Castaño',
  rubio: 'Rubio',
  canoso: 'Canoso',
  rojo: 'Rojo',
}
const OUTFIT_LABELS: Record<Outfit, string> = { original: 'Original', mi_color: 'Mi color' }

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-red-400">
      {message}
    </p>
  )
}

function Swatches<T extends string>({
  name,
  legend,
  ids,
  colors,
  labels,
  value,
  onChange,
  error,
}: {
  name: string
  legend: string
  ids: readonly T[]
  colors: Record<T, string>
  labels: Record<T, string>
  value: T
  onChange: (next: T) => void
  error?: string
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-text">{legend}</legend>
      <div className="flex items-center justify-between">
        {ids.map((id) => (
          <div key={id} className="relative">
            <input
              id={`${name}-${id}`}
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
              className="choice-input"
            />
            <label
              htmlFor={`${name}-${id}`}
              className="swatch"
              aria-label={labels[id]}
              title={labels[id]}
              style={{ '--sw-from': colors[id], '--sw-to': colors[id] } as React.CSSProperties}
            />
          </div>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  )
}

function Choice<T extends string>({
  name,
  legend,
  ids,
  labels,
  value,
  onChange,
  error,
}: {
  name: string
  legend: string
  ids: readonly T[]
  labels: Record<T, string>
  value: T
  onChange: (next: T) => void
  error?: string
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-text">{legend}</legend>
      <div className="grid grid-cols-2 gap-3">
        {ids.map((id) => (
          <div key={id} className="relative">
            <input
              id={`${name}-${id}`}
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
              className="choice-input"
            />
            <label htmlFor={`${name}-${id}`} className="chip">
              {labels[id]}
            </label>
          </div>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  )
}

export function AvatarForm({ defaults, accent }: { defaults: AvatarSettings; accent: AccentId }) {
  const [state, formAction, pending] = useActionState<SaveAvatarState, FormData>(saveAvatarAction, {})
  const [hero, setHero] = useState<Hero>(defaults.hero)
  const [skin, setSkin] = useState<SkinId>(defaults.skin)
  const [hair, setHair] = useState<HairId>(defaults.hair)
  const [outfit, setOutfit] = useState<Outfit>(defaults.outfit)
  const [morning, setMorning] = useState(false)
  const errors = state.errors ?? {}

  const colors = heroColors({ hero, skin, hair, outfit }, accent)

  return (
    <form action={formAction} className="sheet relative mx-auto mt-auto w-full max-w-md space-y-6 px-6 pb-8 pt-8">
      <div>
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-text">Tu avatar</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">Elige cómo se ve. Puedes cambiarlo cuando quieras.</p>
      </div>

      <div>
        <div className="mx-auto aspect-[200/264] w-48 overflow-hidden rounded-2xl bg-[#f4efe6]">
          <HeroAvatar
            hero={hero}
            colors={colors}
            look={morning ? PREVIEW_MORNING : PREVIEW_READY}
            label={`Tu avatar, ${morning ? 'recién levantado' : 'listo'}`}
          />
        </div>
        <button
          type="button"
          onClick={() => setMorning((value) => !value)}
          className="mx-auto mt-3 block text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {morning ? 'Ver cómo se ve listo' : 'Ver cómo se levanta por la mañana'}
        </button>
      </div>

      <Choice name="hero" legend="Personaje" ids={HEROES} labels={HERO_LABELS} value={hero} onChange={setHero} error={errors.hero} />
      <Swatches name="skin" legend="Tono de piel" ids={SKIN_IDS} colors={SKIN_COLORS} labels={SKIN_LABELS} value={skin} onChange={setSkin} error={errors.skin} />
      <Swatches
        name="hair"
        legend="Color de cabello"
        ids={HAIR_IDS}
        colors={Object.fromEntries(HAIR_IDS.map((id) => [id, HAIR_COLORS[id].base])) as Record<HairId, string>}
        labels={HAIR_LABELS}
        value={hair}
        onChange={setHair}
        error={errors.hair}
      />
      <Choice name="outfit" legend="Traje" ids={OUTFITS} labels={OUTFIT_LABELS} value={outfit} onChange={setOutfit} error={errors.outfit} />

      {state.formError && (
        <p role="alert" className="text-center text-sm text-red-400">
          {state.formError}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary h-14 w-full text-[15px] font-medium disabled:opacity-70">
        {pending ? 'Guardando…' : 'Guardar avatar'}
      </button>
    </form>
  )
}
