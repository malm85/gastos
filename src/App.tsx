import { useMemo, useRef, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import SummaryCards from './components/SummaryCards'
import CategoryChart from './components/CategoryChart'
import { useLocalStorage } from './hooks/useLocalStorage'
import { addPeriods, formatPeriodLabel, isInPeriod, periodStart } from './lib/dates'
import { CURRENCIES, formatMoney } from './lib/format'
import { CurrencyContext } from './context/currency'
import type { Expense, Period } from './types'

interface Notice {
  type: 'success' | 'error'
  text: string
}

const PERIODS: { value: Period; label: string }[] = [
  { value: 'day', label: 'Diario' },
  { value: 'week', label: 'Semanal' },
  { value: 'month', label: 'Mensual' },
]

export default function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('gastos:expenses', [])
  const [currency, setCurrency] = useLocalStorage<string>('gastos:currency', 'USD')
  const [period, setPeriod] = useState<Period>('month')
  const [reference, setReference] = useState(() => new Date())
  const [notice, setNotice] = useState<Notice | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  const visible = useMemo(
    () => expenses.filter((expense) => isInPeriod(expense.date, period, reference)),
    [expenses, period, reference],
  )
  const total = visible.reduce((sum, expense) => sum + expense.amount, 0)

  function addExpense(expense: Expense) {
    setExpenses((current) => [expense, ...current])
  }

  function deleteExpense(id: string) {
    setExpenses((current) => current.filter((expense) => expense.id !== id))
  }

  function shiftPeriod(amount: number) {
    setReference((current) => addPeriods(period, periodStart(period, current), amount))
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(expenses, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'gastos.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importJson(file: File) {
    let parsed: unknown
    try {
      parsed = JSON.parse(await file.text())
    } catch {
      setNotice({ type: 'error', text: 'El archivo no es un JSON válido.' })
      return
    }
    if (!Array.isArray(parsed)) {
      setNotice({ type: 'error', text: 'El archivo no tiene el formato esperado.' })
      return
    }
    const imported = parsed.filter(isExpense)
    if (imported.length === 0) {
      setNotice({ type: 'error', text: 'El archivo no contiene gastos válidos.' })
      return
    }
    const ids = new Set(expenses.map((expense) => expense.id))
    const nuevos = imported.filter((expense) => !ids.has(expense.id))
    setExpenses((current) => [...nuevos, ...current])
    setNotice({
      type: 'success',
      text:
        nuevos.length === 0
          ? 'Los gastos del archivo ya estaban registrados.'
          : `Se importaron ${nuevos.length} gasto(s).`,
    })
  }

  return (
    <CurrencyContext.Provider value={currency}>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Mis gastos</h1>
              <p className="text-sm text-slate-400">Todo se guarda en este navegador.</p>
            </div>
            <div className="flex gap-2 text-sm">
              <select
                aria-label="Moneda"
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 outline-none transition hover:bg-slate-800 focus:border-slate-500"
              >
                {CURRENCIES.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                onClick={exportJson}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 transition hover:bg-slate-800"
              >
                Exportar
              </button>
              <button
                onClick={() => fileInput.current?.click()}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 transition hover:bg-slate-800"
              >
                Importar
              </button>
              <input
                ref={fileInput}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) void importJson(file)
                  event.target.value = ''
                }}
              />
            </div>
          </header>

          {notice && (
            <p
              role="status"
              className={
                'rounded-lg border px-3 py-2 text-sm ' +
                (notice.type === 'error'
                  ? 'border-red-900 bg-red-950 text-red-300'
                  : 'border-emerald-900 bg-emerald-950 text-emerald-300')
              }
            >
              {notice.text}
            </p>
          )}

          <SummaryCards expenses={expenses} />

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <ExpenseForm onAdd={addExpense} />
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex rounded-lg bg-slate-800 p-1 text-sm">
                {PERIODS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setPeriod(option.value)}
                    className={
                      'rounded-md px-3 py-1.5 transition ' +
                      (period === option.value
                        ? 'bg-slate-950 font-medium text-slate-100 shadow-sm'
                        : 'text-slate-400 hover:text-slate-100')
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <button
                  onClick={() => shiftPeriod(-1)}
                  aria-label="Período anterior"
                  className="rounded-md border border-slate-800 px-2 py-1 transition hover:bg-slate-800"
                >
                  ‹
                </button>
                <span className="min-w-40 text-center capitalize text-slate-300">
                  {formatPeriodLabel(period, reference)}
                </span>
                <button
                  onClick={() => shiftPeriod(1)}
                  aria-label="Período siguiente"
                  className="rounded-md border border-slate-800 px-2 py-1 transition hover:bg-slate-800"
                >
                  ›
                </button>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-400">
              Total del período:{' '}
              <span className="text-base font-semibold text-slate-100">
                {formatMoney(total, currency)}
              </span>
            </p>

            <div className="mt-4 overflow-hidden">
              <CategoryChart expenses={visible} />
            </div>

            <div className="mt-4 border-t border-slate-800 pt-2">
              <ExpenseList expenses={visible} onDelete={deleteExpense} />
            </div>
          </section>
        </div>
      </div>
    </CurrencyContext.Provider>
  )
}

function isExpense(value: unknown): value is Expense {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.amount === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.note === 'string' &&
    typeof candidate.date === 'string'
  )
}
