'use client'

import { useActionState } from 'react'
import { ACCENT_IDS, ACCENT_STORAGE_KEY, PALETTE, type AccentId } from '@/lib/theme/palette'
import { saveProfileAction, type SaveState } from './actions'

export type HelloDefaults = {
  displayName: string
  email: string
  gender: string
  birthDate: string
  primaryColor: AccentId
}

const GENDER_OPTIONS = [
  { value: 'mujer', label: 'Mujer' },
  { value: 'hombre', label: 'Hombre' },
  { value: 'prefiero_no_decir', label: 'Prefiero no decir' },
]

function previewAccent(id: AccentId) {
  document.documentElement.dataset.accent = id
  try {
    localStorage.setItem(ACCENT_STORAGE_KEY, id)
  } catch {
    // Storage can be blocked; the preview still shows for this visit.
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-red-400">
      {message}
    </p>
  )
}

export function HelloForm({ defaults }: { defaults: HelloDefaults }) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(saveProfileAction, {})
  const values = state.values
  const errors = state.errors ?? {}

  const gender = values?.gender || defaults.gender
  const color = (values?.primaryColor || defaults.primaryColor) as AccentId

  return (
    <form action={formAction} className="sheet relative mx-auto mt-auto w-full max-w-md space-y-6 px-6 pb-8 pt-8">
      <div>
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-text">Confirma tus datos</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Los traemos de tu cuenta de Google. Cámbialos si quieres.
        </p>
      </div>

      <div>
        <label htmlFor="displayName" className="mb-2 block text-sm font-medium text-text">
          Nombre
        </label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          autoComplete="name"
          maxLength={80}
          className="field"
          defaultValue={values?.displayName ?? defaults.displayName}
          aria-invalid={Boolean(errors.displayName)}
          aria-describedby={errors.displayName ? 'displayName-error' : undefined}
        />
        <FieldError id="displayName-error" message={errors.displayName} />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-text">
          Correo
        </label>
        <input id="email" type="email" readOnly value={defaults.email} className="field" aria-describedby="email-note" />
        <p id="email-note" className="mt-2 text-xs text-muted">
          Es el correo con el que inicias sesión, por eso no se puede cambiar aquí.
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-text">Género</legend>
        <div className="grid grid-cols-3 gap-3">
          {GENDER_OPTIONS.map((option) => (
            <div key={option.value} className="relative">
              <input
                id={`gender-${option.value}`}
                type="radio"
                name="gender"
                value={option.value}
                defaultChecked={gender === option.value}
                className="choice-input"
              />
              <label htmlFor={`gender-${option.value}`} className="chip">
                {option.label}
              </label>
            </div>
          ))}
        </div>
        <FieldError id="gender-error" message={errors.gender} />
      </fieldset>

      <div>
        <label htmlFor="birthDate" className="mb-2 block text-sm font-medium text-text">
          Fecha de nacimiento <span className="font-normal text-muted">(opcional)</span>
        </label>
        <input
          id="birthDate"
          name="birthDate"
          type="date"
          min="1900-01-01"
          autoComplete="bday"
          className="field"
          defaultValue={values?.birthDate ?? defaults.birthDate}
          aria-invalid={Boolean(errors.birthDate)}
          aria-describedby={errors.birthDate ? 'birthDate-error' : undefined}
        />
        <FieldError id="birthDate-error" message={errors.birthDate} />
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-text">Color principal</legend>
        <div className="flex items-center justify-between">
          {ACCENT_IDS.map((id) => (
            <div key={id} className="relative">
              <input
                id={`color-${id}`}
                type="radio"
                name="primaryColor"
                value={id}
                defaultChecked={color === id}
                onChange={() => previewAccent(id)}
                className="choice-input"
              />
              <label
                htmlFor={`color-${id}`}
                className="swatch"
                aria-label={PALETTE[id].label}
                title={PALETTE[id].label}
                style={{ '--sw-from': PALETTE[id].from, '--sw-to': PALETTE[id].to } as React.CSSProperties}
              >
                <svg className="check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </label>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">Lo ves al instante y puedes cambiarlo cuando quieras.</p>
        <FieldError id="primaryColor-error" message={errors.primaryColor} />
      </fieldset>

      {state.formError && (
        <p role="alert" className="text-center text-sm text-red-400">
          {state.formError}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary h-14 w-full text-[15px] font-medium disabled:opacity-70">
        {pending ? 'Guardando…' : 'Confirmar y continuar'}
      </button>
    </form>
  )
}
