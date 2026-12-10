/** Frases en la voz del paciente. Pendiente: moverlas a HomeContent para editarlas desde el panel. */
export interface EmpathyPhrase {
  text: string;
  serviceKeyword: string;
}

export const EMPATHY_PHRASES: readonly EmpathyPhrase[] = [
  { text: 'Duermo mal y la cabeza no se me apaga.', serviceKeyword: 'ansiedad' },
  { text: 'Por fuera estoy bien, pero por dentro estoy cansada.', serviceKeyword: 'individual' },
  { text: 'Con mi pareja ya no sabemos hablar sin pelear.', serviceKeyword: 'pareja' },
  { text: 'Siento que algo tiene que cambiar, pero no sé por dónde empezar.', serviceKeyword: 'evaluacion' },
  { text: 'Me cuesta poner límites y termino agotada.', serviceKeyword: 'individual' },
  { text: 'Estoy pasando por una pérdida y no sé cómo seguir.', serviceKeyword: 'individual' },
] as const;
