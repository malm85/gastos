import type { Expense } from '../types'
import { formatMoney } from '../lib/format'
import { useCurrency } from '../context/currency'

interface Props {
  expenses: Expense[]
  onDelete: (id: string) => void
}

export default function ExpenseList({ expenses, onDelete }: Props) {
  const currency = useCurrency()
  if (expenses.length === 0) {
    return <p className="text-sm text-slate-500">Aún no hay gastos registrados en este período.</p>
  }

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <ul className="divide-y divide-slate-100">
      {sorted.map((expense) => (
        <li key={expense.id} className="flex items-center gap-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-900">
              {expense.note || expense.category}
            </p>
            <p className="text-xs text-slate-500">
              {expense.category} · {new Date(expense.date + 'T00:00:00').toLocaleDateString('es')}
            </p>
          </div>
          <span className="text-sm font-semibold text-slate-900">{formatMoney(expense.amount, currency)}</span>
          <button
            onClick={() => onDelete(expense.id)}
            aria-label="Eliminar gasto"
            className="rounded-md px-2 py-1 text-xs text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}
