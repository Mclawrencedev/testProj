import React, { useState, ReactNode } from 'react';
import { CurrencyContext, type Currency, type CurrencyContextType } from './CurrencyContextDef';

// Mock exchange rate: 1 USD = 16.50 ZMW (as of Jan 2026)
const EXCHANGE_RATES = {
  'USD': 1,
  'ZMW': 16.50
};

// Function to detect country based on mock data (in real app, use geolocation API)
const detectCountry = () => {
  // Mock detection - in production, use geolocation or user IP to detect
  // For now, we'll check localStorage or default to ZAMBIA for demo
  const stored = localStorage.getItem('detectedCountry');
  if (stored === 'USA') return 'USA' as const;
  return 'ZAMBIA' as const;
};

// Get default currency based on country
const getDefaultCurrency = (country: string): Currency => {
  return country === 'ZAMBIA' ? 'ZMW' : 'USD';
};

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const detectedCountry = detectCountry();
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(
    (localStorage.getItem('selectedCurrency') as Currency) || getDefaultCurrency(detectedCountry)
  );

  const getSymbol = (): string => {
    return selectedCurrency === 'ZMW' ? 'K' : '$';
  };

  const convertCurrency = (amount: number, fromCurrency: Currency, toCurrency: Currency): number => {
    if (fromCurrency === toCurrency) return amount;
    
    // Convert to USD first, then to target currency
    const amountInUSD = amount / EXCHANGE_RATES[fromCurrency];
    const convertedAmount = amountInUSD * EXCHANGE_RATES[toCurrency];
    
    return Math.round(convertedAmount * 100) / 100;
  };

  const formatCurrency = (amount: number): string => {
    const symbol = getSymbol();
    const formatted = amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return `${symbol}${formatted}`;
  };

  const handleSetCurrency = (currency: Currency) => {
    setSelectedCurrency(currency);
    localStorage.setItem('selectedCurrency', currency);
  };

  const value: CurrencyContextType = {
    selectedCurrency,
    setSelectedCurrency: handleSetCurrency,
    detectedCountry,
    getSymbol,
    convertCurrency,
    formatCurrency
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}
