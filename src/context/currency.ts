import { createContext, useContext } from 'react'

export const CurrencyContext = createContext<string>('USD')

export function useCurrency(): string {
  return useContext(CurrencyContext)
}
