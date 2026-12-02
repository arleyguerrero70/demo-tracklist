import { DEFAULT_ACCENT, isAccentId, type AccentId } from '@/lib/theme/palette'

export const GENDERS = ['mujer', 'hombre', 'prefiero_no_decir'] as const
export type Gender = (typeof GENDERS)[number]

export type ProfileInput = {
  displayName: string
  gender: string
  birthDate: string
  primaryColor: string
}

export type Profile = {
  displayName: string
  gender: Gender
  birthDate: string | null
  primaryColor: AccentId
}

export type ProfileErrors = Partial<Record<keyof ProfileInput, string>>

export type ProfileResult =
  | { ok: true; value: Profile }
  | { ok: false; errors: ProfileErrors }

export const MAX_NAME_LENGTH = 60
const MIN_BIRTH_DATE = '1900-01-01'

function isGender(value: string): value is Gender {
  return (GENDERS as readonly string[]).includes(value)
}

function isRealDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false
  const date = new Date(`${iso}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === iso
}

export function validateProfileInput(
  input: ProfileInput,
  today: Date,
): ProfileResult {
  const errors: ProfileErrors = {}

  const displayName = input.displayName.trim()
  if (displayName.length === 0) {
    errors.displayName = 'Escribe tu nombre.'
  } else if (displayName.length > MAX_NAME_LENGTH) {
    errors.displayName = `El nombre admite hasta ${MAX_NAME_LENGTH} caracteres.`
  }

  const genderInput = input.gender.trim()
  let gender: Gender = 'prefiero_no_decir'
  if (genderInput !== '') {
    if (isGender(genderInput)) gender = genderInput
    else errors.gender = 'Elige una de las opciones disponibles.'
  }

  const birthInput = input.birthDate.trim()
  let birthDate: string | null = null
  if (birthInput !== '') {
    const todayIso = today.toISOString().slice(0, 10)
    if (!isRealDate(birthInput)) {
      errors.birthDate = 'Escribe una fecha válida.'
    } else if (birthInput > todayIso) {
      errors.birthDate = 'La fecha no puede estar en el futuro.'
    } else if (birthInput < MIN_BIRTH_DATE) {
      errors.birthDate = 'La fecha debe ser posterior a 1900.'
    } else {
      birthDate = birthInput
    }
  }

  const colorInput = input.primaryColor.trim()
  let primaryColor: AccentId = DEFAULT_ACCENT
  if (colorInput !== '') {
    if (isAccentId(colorInput)) primaryColor = colorInput
    else errors.primaryColor = 'Elige uno de los colores disponibles.'
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, value: { displayName, gender, birthDate, primaryColor } }
}
