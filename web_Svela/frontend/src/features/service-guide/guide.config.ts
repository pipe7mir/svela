export const GUIDE_STEPS = ['¿Qué te trae?', '¿Cómo prefieres?', '¿Cuándo te queda mejor?'] as const;

export interface GuideOption {
  id: string;
  label: string;
  hint: string;
}

export function modalityOptions(city: string): GuideOption[] {
  return [
    { id: 'presencial', label: 'Presencial', hint: `En el consultorio, en ${city}` },
    { id: 'online', label: 'Online', hint: 'Por videollamada, desde donde estés' },
    { id: 'sin-definir', label: 'Aún no sé', hint: 'Lo hablamos en la primera conversación' },
  ];
}

export const TIME_OPTIONS: readonly GuideOption[] = [
  { id: 'manana', label: 'En la mañana', hint: 'Antes del mediodía' },
  { id: 'tarde', label: 'En la tarde', hint: 'Después del almuerzo' },
  { id: 'flexible', label: 'Me adapto', hint: 'Cualquier horario disponible' },
];
