import type { Expense } from '../types'
import { isInPeriod } from '../lib/dates'
import { formatMoney } from '../lib/format'
import { useCurrency } from '../context/currency'

interface Props {
  expenses: Expense[]
}

export default function SummaryCards({ expenses }: Props) {
  const currency = useCurrency()
  const now = new Date()
  const total = (period: 'day' | 'week' | 'month') =>
    expenses
      .filter((e) => isInPeriod(e.date, period, now))
      .reduce((sum, e) => sum + e.amount, 0)

  const cards = [
    { label: 'Hoy', value: total('day') },
    { label: 'Esta semana', value: total('week') },
    { label: 'Este mes', value: total('month') },
  ]

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">{card.label}</p>
          <p className="mt-1 text-2xl font-semibold text-slate-100">{formatMoney(card.value, currency)}</p>
        </div>
      ))}
    </div>
  )
}
