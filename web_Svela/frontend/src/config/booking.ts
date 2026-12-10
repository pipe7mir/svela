/**
 * Configuración del flujo de reserva. Pendiente: la disponibilidad real debe venir de la API
 * (módulo de agenda). Mientras tanto: lunes a viernes, con estas franjas.
 */
export interface BookingService {
  id: 'individual' | 'pareja' | 'talleres';
  label: string;
  /** Palabra para encontrar el servicio en la API y tomar su precio y duración. */
  keyword: string;
  fallbackDuration: string;
}

export const BOOKING_SERVICES: readonly BookingService[] = [
  { id: 'individual', label: 'Terapia individual', keyword: 'individual', fallbackDuration: '50 min' },
  { id: 'pareja', label: 'Terapia de pareja', keyword: 'pareja', fallbackDuration: '60 min' },
  { id: 'talleres', label: 'Talleres', keyword: 'taller', fallbackDuration: '[DURACIÓN]' },
] as const;

export const BOOKING_SLOTS = ['09:00 AM', '10:30 AM', '03:00 PM', '04:30 PM'] as const;

/** 1 = lunes … 5 = viernes (getDay de JavaScript). */
export const BOOKING_WEEKDAYS: readonly number[] = [1, 2, 3, 4, 5];
