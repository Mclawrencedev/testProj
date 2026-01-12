import React from 'react';
import { motion } from 'framer-motion';
import { DollarSignIcon, GlobeIcon } from 'lucide-react';
import { useCurrency } from '../contexts/useCurrencyHook';

export function CurrencySelector() {
  const { selectedCurrency, setSelectedCurrency, detectedCountry, getSymbol } = useCurrency();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
          <DollarSignIcon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Currency & Region</h3>
          <p className="text-xs text-slate-600">
            <GlobeIcon className="w-3 h-3 inline mr-1" />
            Detected: {detectedCountry}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">
          Select Currency
        </label>
        <div className="flex gap-2">
          {(['USD', 'ZMW'] as const).map(currency => (
            <motion.button
              key={currency}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCurrency(currency)}
              className={`flex-1 px-4 py-2 rounded-xl font-semibold transition-all text-sm ${
                selectedCurrency === currency
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {currency === 'USD' ? '$ USD' : 'K ZMW'}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200">
        <p className="text-xs text-slate-600 mb-2">Exchange Rate:</p>
        <div className="bg-slate-50 rounded-lg p-3">
          <p className="text-sm font-semibold text-slate-900">
            1 USD = 16.50 ZMW
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Current: {getSymbol()}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
