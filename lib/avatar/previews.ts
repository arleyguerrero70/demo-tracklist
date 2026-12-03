import type { AvatarState } from './state'

export type AvatarLook = Pick<
  AvatarState,
  'face' | 'hair' | 'eyeGunk' | 'breath' | 'body' | 'glasses' | 'flies' | 'shine' | 'mask'
>

// Two fixed looks for the editor, so the person can see their hair colour
// (only visible when the hood is down, in the morning) and the finished hero.
export const PREVIEW_MORNING: AvatarLook = {
  face: 'despierto',
  hair: 'despeinado',
  eyeGunk: true,
  breath: 'mala',
  body: 'normal',
  glasses: false,
  flies: true,
  shine: false,
  mask: 'cabello',
}

export const PREVIEW_READY: AvatarLook = {
  face: 'despierto',
  hair: 'peinado',
  eyeGunk: false,
  breath: 'buena',
  body: 'normal',
  glasses: false,
  flies: false,
  shine: true,
  mask: 'puesta',
}
