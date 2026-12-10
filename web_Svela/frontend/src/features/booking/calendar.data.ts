export const WEEK_DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as const;

export const TIME_SLOTS = ['09:00 AM', '10:30 AM', '03:00 PM', '04:30 PM'] as const;

export const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
] as const;

export interface CalendarCell {
  day: number | null;
  available: boolean;
  tone: 'olive' | 'ocre';
}

export function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const leadingEmpty = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: CalendarCell[] = [];

  for (let i = 0; i < leadingEmpty; i += 1) {
    cells.push({ day: null, available: false, tone: 'olive' });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const weekday = new Date(year, monthIndex, day).getDay();
    const available = weekday !== 0 && day % 2 === 0;
    const tone = day % 4 === 0 ? 'ocre' : 'olive';
    cells.push({ day, available, tone });
  }
  return cells;
}
