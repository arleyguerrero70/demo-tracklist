import { ACTION_IDS, type ActionId, type Schedule } from '@/lib/avatar/state'

// The daily actions are fixed in code: people can confirm them, never delete or add.
export const ACTION_LABELS: Record<ActionId, { title: string; hint: string }> = {
  despertar: { title: 'Despertar', hint: 'Arrancar el día a tu hora' },
  banar: { title: 'Bañarme', hint: 'Agua, jabón y a brillar' },
  tenderCama: { title: 'Tender la cama', hint: 'La primera victoria del día' },
  ordenarCuarto: { title: 'Ordenar el cuarto', hint: 'Cinco minutos bastan' },
  desayuno: { title: 'Desayunar', hint: 'Combustible para empezar' },
  almuerzo: { title: 'Almorzar', hint: 'Una pausa de verdad' },
  cena: { title: 'Cenar', hint: 'Cerrar el día comiendo bien' },
  estudiar: { title: 'Estudiar', hint: 'Un bloque de aprendizaje' },
  ejercicio: { title: 'Hacer ejercicio', hint: 'Mover el cuerpo' },
}

export function parseActionId(value: unknown): ActionId | null {
  return typeof value === 'string' && (ACTION_IDS as readonly string[]).includes(value) ? (value as ActionId) : null
}

export function visibleActions(schedule: Schedule): ActionId[] {
  return ACTION_IDS.filter((id) => id !== 'ejercicio' || schedule.exerciseEnabled)
}
