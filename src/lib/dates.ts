import type { Period } from '../types'

export function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function startOfWeek(date: Date): Date {
  const d = startOfDay(date)
  const day = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - day)
  return d
}

export function startOfMonth(date: Date): Date {
  const d = startOfDay(date)
  d.setDate(1)
  return d
}

export function periodStart(period: Period, date: Date): Date {
  if (period === 'day') return startOfDay(date)
  if (period === 'week') return startOfWeek(date)
  return startOfMonth(date)
}

export function addPeriods(period: Period, date: Date, amount: number): Date {
  const d = new Date(date)
  if (period === 'day') d.setDate(d.getDate() + amount)
  else if (period === 'week') d.setDate(d.getDate() + amount * 7)
  else d.setMonth(d.getMonth() + amount)
  return d
}

export function isInPeriod(iso: string, period: Period, reference: Date): boolean {
  const date = new Date(iso + 'T00:00:00')
  const start = periodStart(period, reference)
  const end = addPeriods(period, start, 1)
  return date >= start && date < end
}

export function toInputDate(date: Date): string {
  const offset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - offset).toISOString().slice(0, 10)
}

export function formatPeriodLabel(period: Period, reference: Date): string {
  const start = periodStart(period, reference)
  if (period === 'day') {
    return start.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })
  }
  if (period === 'week') {
    const end = addPeriods('day', addPeriods('week', start, 1), -1)
    const fmt = (d: Date) => d.toLocaleDateString('es', { day: 'numeric', month: 'short' })
    return `${fmt(start)} \u2013 ${fmt(end)}`
  }
  return start.toLocaleDateString('es', { month: 'long', year: 'numeric' })
}
