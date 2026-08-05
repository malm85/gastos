export function formatMoney(amount: number): string {
  return amount.toLocaleString('es', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  })
}
