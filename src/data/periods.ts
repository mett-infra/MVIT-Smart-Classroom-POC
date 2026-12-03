/*
  The college day in periods (India edition).
  Eight one-hour periods with a lunch break. Classes keep their clock times; these helpers add the period names.
*/

export interface Period {
  id: string // 'P1'
  n: number
  start: string
  end: string
}

export const PERIODS: Period[] = [
  { id: 'P1', n: 1, start: '08:00', end: '09:00' },
  { id: 'P2', n: 2, start: '09:00', end: '10:00' },
  { id: 'P3', n: 3, start: '10:00', end: '11:00' },
  { id: 'P4', n: 4, start: '11:00', end: '12:00' },
  { id: 'P5', n: 5, start: '12:00', end: '13:00' },
  { id: 'P6', n: 6, start: '14:00', end: '15:00' },
  { id: 'P7', n: 7, start: '15:00', end: '16:00' },
  { id: 'P8', n: 8, start: '16:00', end: '17:00' },
]

export const LUNCH = { start: '13:00', end: '14:00' }

/** Holidays inside the demo week (Mon 19 to Fri 23 Oct 2026), keyed by weekday (1 = Mon). */
export const WEEK_HOLIDAYS: Record<number, string> = { 2: 'Ayudha Puja and Vijayadashami' }

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

/** The periods a class covers, for example P3, or P6 and P7 for a two-hour lab. */
export function periodsOf(start: string, end: string): Period[] {
  const a = toMin(start)
  const b = toMin(end)
  return PERIODS.filter((p) => toMin(p.start) < b && toMin(p.end) > a)
}

/** "P3" or "P6–P7". Empty when the time is outside the periods. */
export function periodShort(start: string, end: string): string {
  const ps = periodsOf(start, end)
  if (ps.length === 0) return ''
  return ps.length === 1 ? ps[0].id : `${ps[0].id}–${ps[ps.length - 1].id}`
}

/** "Period 3" or "Periods 6–7". */
export function periodLabel(start: string, end: string): string {
  const ps = periodsOf(start, end)
  if (ps.length === 0) return ''
  return ps.length === 1 ? `Period ${ps[0].n}` : `Periods ${ps[0].n}–${ps[ps.length - 1].n}`
}

/** The period running at a clock time, for example "Period 3" at 10:12, or "Lunch break". */
export function periodAt(time: string): string {
  const t = toMin(time)
  if (t >= toMin(LUNCH.start) && t < toMin(LUNCH.end)) return 'Lunch break'
  const p = PERIODS.find((x) => toMin(x.start) <= t && t < toMin(x.end))
  return p ? `Period ${p.n}` : 'After college hours'
}
