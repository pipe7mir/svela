export const ROTATING_TOPICS = [
  'la ansiedad',
  'tu relación de pareja',
  'un duelo',
  'los cambios que te asustan',
  'tu autoestima',
  'el cansancio que no se va',
] as const;

export const MARQUEE_WORDS = [
  'sin juicios',
  'a tu ritmo',
  'presencial y online',
  'confidencial',
  'con calma',
  'paso a paso',
] as const;

export interface Mood {
  id: string;
  label: string;
  message: string;
  serviceKeyword: string;
  whatsappText: string;
}

export const MOODS: readonly Mood[] = [
  {
    id: 'ansiedad',
    label: 'Con ansiedad',
    message:
      'Cuando la cabeza no se apaga, todo cansa más. No es exageración: es tu cuerpo pidiendo una pausa. Podemos aprender juntos a bajarle el volumen.',
    serviceKeyword: 'ansiedad',
    whatsappText: 'Hola Sandra, últimamente me siento con mucha ansiedad y quisiera hablar contigo.',
  },
  {
    id: 'cansancio',
    label: 'Agotada o agotado',
    message:
      'Sostener todo por fuera mientras por dentro no queda energía es muy difícil. Mereces un espacio donde no tengas que estar bien.',
    serviceKeyword: 'individual',
    whatsappText: 'Hola Sandra, me siento agotada/o y quisiera empezar un proceso.',
  },
  {
    id: 'tristeza',
    label: 'Triste',
    message:
      'La tristeza también necesita ser escuchada, sin prisa por que se vaya. Aquí puedes ponerle palabras a lo que sientes.',
    serviceKeyword: 'individual',
    whatsappText: 'Hola Sandra, he estado muy triste y quisiera hablar con alguien.',
  },
  {
    id: 'pareja',
    label: 'Lejos de mi pareja',
    message:
      'Cuando cada conversación termina en pelea, es fácil sentirse solo estando en pareja. Se puede volver a hablar de otra manera.',
    serviceKeyword: 'pareja',
    whatsappText: 'Hola Sandra, quisiera información sobre terapia de pareja.',
  },
  {
    id: 'confusion',
    label: 'Confundida o confundido',
    message:
      'No saber qué te pasa también es un buen punto de partida. En la primera conversación lo vamos ordenando juntos.',
    serviceKeyword: 'evaluacion',
    whatsappText: 'Hola Sandra, no sé muy bien qué me pasa y quisiera orientación.',
  },
  {
    id: 'cambio',
    label: 'Lista para un cambio',
    message:
      'Qué bonito que te estés dando este momento. La terapia también es para crecer, no solo para cuando duele.',
    serviceKeyword: 'individual',
    whatsappText: 'Hola Sandra, quiero empezar un proceso de crecimiento personal.',
  },
] as const;

export interface ExternalReading {
  title: string;
  source: string;
  url: string;
  note: string;
}

/** Lecturas que Sandra recomienda (tomadas del sitio actual). Editar la nota con sus palabras. */
export const RECOMMENDED_READINGS: readonly ExternalReading[] = [
  {
    title: 'La OMS insta a pasar de un modelo institucional a uno comunitario en salud mental',
    source: 'Organización Mundial de la Salud',
    url: 'https://www.who.int/es/news-room/09-10-2026-who-urges-shift-from-institutional-to-community-based-mental-health-care',
    note: '[Por qué Sandra recomienda esta lectura, en una frase]',
  },
  {
    title: 'Salud mental: información confiable para entender lo que sientes',
    source: 'MedlinePlus',
    url: 'https://www.medlineplus.gov/spanish/mentalhealth.html',
    note: '[Por qué Sandra recomienda esta lectura, en una frase]',
  },
  {
    title: 'Ansiedad: qué es, cómo se manifiesta y cuándo pedir ayuda',
    source: 'MedlinePlus',
    url: 'https://www.medlineplus.gov/spanish/anxiety.html',
    note: '[Por qué Sandra recomienda esta lectura, en una frase]',
  },
] as const;
