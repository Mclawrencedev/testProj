import { createContext } from 'react';

export type Currency = 'USD' | 'ZMW';
export type Country = 'USA' | 'ZAMBIA';

export interface CurrencyContextType {
  selectedCurrency: Currency;
  setSelectedCurrency: (currency: Currency) => void;
  detectedCountry: Country;
  getSymbol: () => string;
  convertCurrency: (amount: number, fromCurrency: Currency, toCurrency: Currency) => number;
  formatCurrency: (amount: number) => string;
}

export const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);
