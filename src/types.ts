export type Period = 'day' | 'week' | 'month'

export interface Expense {
  id: string
  amount: number
  category: string
  note: string
  date: string
}

export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Hogar',
  'Salud',
  'Ocio',
  'Compras',
  'Otros',
] as const
