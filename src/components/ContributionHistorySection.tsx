import React from 'react';
import { motion } from 'framer-motion';
import { HistoryIcon, DollarSignIcon, HeartIcon, CalendarIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/useCurrencyHook';
import { type Currency } from '../contexts/CurrencyContextDef';
export function ContributionHistorySection() {
  const {
    offerings,
    donations
  } = useData();
  const {
    user
  } = useAuth();
  const {
    formatCurrency,
    convertCurrency,
    selectedCurrency
  } = useCurrency();
  if (!user) return null;
  // Filter contributions for current user
  const userOfferings = offerings.filter(o => o.userId === user.email);
  const userDonations = donations.filter(d => d.userId === user.email && !d.isAnonymous);
  
  // Convert amounts to selected currency
  const convertAmount = (amount: number, fromCurrency = 'USD') => {
    return convertCurrency(amount, fromCurrency as Currency, selectedCurrency);
  };
  
  const totalOfferings = userOfferings.reduce((sum, o) => sum + convertAmount(o.amount, o.currency), 0);
  const totalDonations = userDonations.reduce((sum, d) => sum + convertAmount(d.amount), 0);
  const totalContributions = totalOfferings + totalDonations;
  // Combine and sort by date
  const allContributions = [...userOfferings.map(o => ({
    ...o,
    type: 'offering' as const
  })), ...userDonations.map(d => ({
    ...d,
    type: 'donation' as const
  }))].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-6">
      <motion.div variants={item} className="flex items-center gap-4 mb-2">
        <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <HistoryIcon className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            My Contributions
          </h2>
          <p className="text-sm text-slate-600">Your giving history</p>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4">
        <motion.div variants={item} className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <DollarSignIcon className="w-6 h-6" />
            <span className="text-sm font-bold opacity-90">
              Total Contributions
            </span>
          </div>
          <p className="text-5xl font-bold mb-2">
            {formatCurrency(totalContributions)}
          </p>
          <p className="text-sm opacity-75">
            {allContributions.length} contributions in {selectedCurrency}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div variants={item} className="bg-white border-2 border-emerald-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-emerald-600 mb-2">
              <DollarSignIcon className="w-5 h-5" />
              <span className="text-xs font-bold">Offerings</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatCurrency(totalOfferings)}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {userOfferings.length} offerings
            </p>
          </motion.div>

          <motion.div variants={item} className="bg-white border-2 border-amber-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-amber-600 mb-2">
              <HeartIcon className="w-5 h-5" />
              <span className="text-xs font-bold">Donations</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatCurrency(totalDonations)}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {userDonations.length} donations
            </p>
          </motion.div>
        </div>
      </div>

      {/* Contribution History */}
      <motion.div variants={item} className="space-y-3">
        <h3 className="font-bold text-slate-900 text-lg">Recent History</h3>
        {allContributions.length === 0 ? <div className="text-center py-12 text-slate-500">
            <HistoryIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No contributions yet</p>
          </div> : <div className="space-y-3">
            {allContributions.map((contribution, index) => <motion.div key={`${contribution.type}-${contribution.id}`} initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: index * 0.05
        }} className="bg-white border-2 border-slate-200 rounded-2xl p-5 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-lg mb-1">
                      {contribution.type === 'offering' ? (contribution as typeof userOfferings[0]).type : (contribution as typeof userDonations[0]).projectName}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CalendarIcon className="w-4 h-4" />
                      <span className="font-medium">{contribution.date}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-emerald-600">
                    {formatCurrency(convertAmount(contribution.amount, (contribution as typeof userOfferings[0]).currency || 'USD'))}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1.5 rounded-xl text-xs font-bold ${contribution.type === 'offering' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {contribution.type === 'offering' ? <>
                        <DollarSignIcon className="w-3 h-3 inline mr-1" />
                        Offering
                      </> : <>
                        <HeartIcon className="w-3 h-3 inline mr-1" />
                        Donation
                      </>}
                  </span>
                  {contribution.type === 'offering' && <span className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold">
                      {(contribution as typeof userOfferings[0]).method}
                    </span>}
                </div>
              </motion.div>)}
          </div>}
      </motion.div>
    </motion.div>;
}