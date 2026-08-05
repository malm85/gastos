import { useState, type FormEvent } from 'react'
import { CATEGORIES, type Expense } from '../types'
import { toInputDate } from '../lib/dates'

interface Props {
  onAdd: (expense: Expense) => void
}

export default function ExpenseForm({ onAdd }: Props) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<string>(CATEGORIES[0])
  const [note, setNote] = useState('')
  const [date, setDate] = useState(toInputDate(new Date()))
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const value = Number(amount.replace(',', '.'))
    if (!Number.isFinite(value) || value <= 0) {
      setError('Ingresa un monto mayor a 0')
      return
    }
    onAdd({
      id: crypto.randomUUID(),
      amount: Math.round(value * 100) / 100,
      category,
      note: note.trim(),
      date,
    })
    setAmount('')
    setNote('')
    setError('')
  }

  const field =
    'w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500'

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_2fr_auto]">
      <label className="grid gap-1">
        <span className="text-xs text-slate-400">Monto</span>
        <input
          className={field}
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-slate-400">Categoría</span>
        <select className={field} value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-slate-400">Fecha</span>
        <input
          className={field}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-slate-400">Descripción</span>
        <input
          className={field}
          placeholder="Opcional"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <div className="grid gap-1">
        <span className="hidden text-xs sm:block">&nbsp;</span>
        <button
          type="submit"
          className="rounded-lg bg-slate-100 px-5 py-2 text-sm font-medium text-slate-900 transition hover:bg-white"
        >
          Agregar
        </button>
      </div>
      {error && <p className="text-sm text-red-400 sm:col-span-5">{error}</p>}
    </form>
  )
}
