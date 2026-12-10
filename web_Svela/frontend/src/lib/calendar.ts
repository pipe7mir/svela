import { BOOKING_WEEKDAYS } from '@/config';

const DAY_MS = 86_400_000;

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  return new Date(startOfDay(date).getTime() + days * DAY_MS);
}

export function sameDay(a: Date | null, b: Date | null): boolean {
  return Boolean(a && b && a.toDateString() === b.toDateString());
}

/** Lunes de la semana de `date`. */
export function startOfWeek(date: Date): Date {
  const offset = (date.getDay() + 6) % 7;
  return addDays(date, -offset);
}

export function weekDays(anchor: Date): Date[] {
  const monday = startOfWeek(anchor);
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

/** Cuadrícula de 6 semanas (lunes a domingo) que cubre el mes de `anchor`. */
export function monthMatrix(anchor: Date): Date[] {
  const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const start = startOfWeek(first);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}

export function isAvailable(date: Date, today: Date): boolean {
  return startOfDay(date) > startOfDay(today) && BOOKING_WEEKDAYS.includes(date.getDay());
}

export function monthLabel(date: Date): string {
  const label = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function longDate(date: Date): string {
  return new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
}

export const WEEKDAY_LABELS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] as const;

export function toIsoDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${String(date.getFullYear())}-${m}-${d}`;
}

/** Primer día disponible a partir de mañana (busca hasta 3 semanas). */
export function firstAvailable(today: Date): Date {
  for (let i = 1; i <= 21; i += 1) {
    const day = addDays(today, i);
    if (isAvailable(day, today)) return day;
  }
  return today;
}
