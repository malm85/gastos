export const CURRENCIES = [
  { code: 'USD', label: 'USD · Dólar' },
  { code: 'EUR', label: 'EUR · Euro' },
  { code: 'MXN', label: 'MXN · Peso mexicano' },
  { code: 'COP', label: 'COP · Peso colombiano' },
  { code: 'CLP', label: 'CLP · Peso chileno' },
  { code: 'ARS', label: 'ARS · Peso argentino' },
  { code: 'PEN', label: 'PEN · Sol' },
  { code: 'BOB', label: 'BOB · Boliviano' },
  { code: 'UYU', label: 'UYU · Peso uruguayo' },
  { code: 'BRL', label: 'BRL · Real' },
] as const

export function formatMoney(amount: number, currency: string): string {
  try {
    return amount.toLocaleString('es', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    })
  } catch {
    return amount.toFixed(2)
  }
}
