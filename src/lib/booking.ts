/* ============================================================
   Booking domain — types, constants & pure date helpers.
   Frontend-only. No network. Used by the booking island script.
   ============================================================ */

export const TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
] as const;

export type TimeSlot = (typeof TIME_SLOTS)[number];

export interface BookingState {
  step: number; // 0..5
  serviceId: string | null;
  barberId: string | null;
  date: string | null; // ISO yyyy-mm-dd
  time: TimeSlot | null;
  name: string;
  phone: string;
  email: string;
  reference: string | null;
}

export const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

/** Local-time ISO date (yyyy-mm-dd) — avoids UTC off-by-one. */
export function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Sunday is treated as a closed day (getDay() === 0). */
export function isClosed(date: Date): boolean {
  return date.getDay() === 0;
}

export function isPast(date: Date): boolean {
  return startOfDay(date).getTime() < startOfDay(new Date()).getTime();
}

export function isSameDay(a: Date, b: Date): boolean {
  return toISO(a) === toISO(b);
}

/**
 * Build a 6-row (42 cell) calendar grid for the given month,
 * week starting on Monday. Returns nulls for leading/trailing pad.
 */
export function buildMonthGrid(year: number, month: number): (Date | null)[] {
  const first = new Date(year, month, 1);
  // JS: 0=Sun..6=Sat → shift so Monday = 0
  const lead = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  // keep a stable 6-week height when possible
  while (cells.length < 42) cells.push(null);
  return cells;
}

export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function generateReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `MN-${code}`;
}

export const STEPS = [
  "Service",
  "Barber",
  "Date",
  "Time",
  "Review",
  "Done",
] as const;
