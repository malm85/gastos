import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Expense } from '../types'
import { formatMoney } from '../lib/format'
import { useCurrency } from '../context/currency'

interface Props {
  expenses: Expense[]
}

export default function CategoryChart({ expenses }: Props) {
  const currency = useCurrency()
  const totals = new Map<string, number>()
  for (const expense of expenses) {
    totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount)
  }
  const data = [...totals.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total)

  if (data.length === 0) {
    return <p className="text-sm text-slate-500">Sin gastos en este período.</p>
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="category" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} width={60} />
          <Tooltip formatter={(value) => formatMoney(Number(value), currency)} />
          <Bar dataKey="total" fill="#0f172a" radius={[6, 6, 0, 0]} maxBarSize={64} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
