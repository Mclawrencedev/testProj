import { useContext } from 'react';
import { CurrencyContext } from './CurrencyContextDef';

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}

