import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSignIcon, CalendarIcon, TrendingUpIcon, SparklesIcon, UserIcon, HeartIcon, CreditCardIcon, SmartphoneIcon, GlobeIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const OFFERING_TYPES = [{
  id: 'tithes',
  name: 'Tithes & Offerings',
  color: 'from-blue-500 to-cyan-500'
}, {
  id: 'building',
  name: 'Building Fund',
  color: 'from-indigo-500 to-purple-500'
}, {
  id: 'missions',
  name: 'Missions',
  color: 'from-emerald-500 to-teal-500'
}, {
  id: 'special',
  name: 'Special Offering',
  color: 'from-amber-500 to-orange-500'
}, {
  id: 'youth',
  name: 'Youth Ministry',
  color: 'from-pink-500 to-rose-500'
}, {
  id: 'benevolence',
  name: 'Benevolence Fund',
  color: 'from-violet-500 to-purple-500'
}, {
  id: 'music',
  name: 'Music Ministry',
  color: 'from-cyan-500 to-blue-500'
}, {
  id: 'other',
  name: 'Other',
  color: 'from-slate-500 to-slate-600'
}];

export function OfferingsSection() {
  const {
    offerings,
    addOffering,
    currency
  } = useData();
  const {
    user
  } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState<'give' | 'today' | 'history'>('give');
  const [isPaymentPromptOpen, setIsPaymentPromptOpen] = useState(false);
  const [pendingOfferings, setPendingOfferings] = useState<Record<string, string> | null>(null);

  const isTreasurer = user?.role === 'admin' || user?.role === 'treasurer';
  const isGuest = user?.role === 'guest';

  // Filter offerings
  const userOfferings = isTreasurer
    ? offerings
    : offerings.filter(o => o.userId === user?.email);

  const todayOfferings = userOfferings.filter(o => o.date === selectedDate);
  const totalToday = todayOfferings.reduce((sum, offering) => sum + offering.amount, 0);

  // Group offerings by type for history view
  const offeringsByType = userOfferings.reduce((acc, offering) => {
    if (!acc[offering.type]) acc[offering.type] = [];
    acc[offering.type].push(offering);
    return acc;
  }, {} as Record<string, typeof offerings>);

  // Give Form State
  const [newOfferings, setNewOfferings] = useState<Record<string, string>>(OFFERING_TYPES.reduce((acc, type) => ({
    ...acc,
    [type.id]: ''
  }), {}));

  const handleAmountChange = (typeId: string, value: string) => {
    setNewOfferings(prev => ({
      ...prev,
      [typeId]: value
    }));
  };

  const totalNewAmount = Object.values(newOfferings).reduce((sum, amount) => {
    return sum + (amount ? parseFloat(amount) : 0);
  }, 0);

  const handleGiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalNewAmount > 0) {
      setPendingOfferings(newOfferings);
      setIsPaymentPromptOpen(true);
    }
  };

  const completePayment = (method: string) => {
    if (!user || !pendingOfferings) return;

    Object.entries(pendingOfferings).forEach(([typeId, amount]) => {
      if (amount && parseFloat(amount) > 0) {
        const offeringType = OFFERING_TYPES.find(t => t.id === typeId);
        if (offeringType) {
          addOffering({
            userId: user.email,
            userName: user.name,
            type: offeringType.name,
            amount: parseFloat(amount),
            date: new Date().toISOString().split('T')[0],
            method: method,
            currency
          });
        }
      }
    });

    setPendingOfferings(null);
    setIsPaymentPromptOpen(false);
    setNewOfferings(OFFERING_TYPES.reduce((acc, type) => ({
      ...acc,
      [type.id]: ''
    }), {}));
    alert(`Offerings submitted successfully via ${method}!`);
    setViewMode('history');
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return <>
    <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            {currency === 'ZMW' ? <span className="text-2xl font-bold text-white font-sans">K</span> : <DollarSignIcon className="w-7 h-7 text-white" />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Offerings & Giving</h2>
            <p className="text-sm text-slate-600">Manage contributions</p>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 bg-white p-1 rounded-2xl border border-slate-200">
        <button onClick={() => setViewMode('give')} className={`flex-1 px-4 py-3 rounded-xl font-bold transition-all ${viewMode === 'give' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50'}`}>
          <HeartIcon className="w-4 h-4 inline mr-2" />
          Give
        </button>
        <button onClick={() => setViewMode('today')} className={`flex-1 px-4 py-3 rounded-xl font-bold transition-all ${viewMode === 'today' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50'}`}>
          Today
        </button>
        <button onClick={() => setViewMode('history')} className={`flex-1 px-4 py-3 rounded-xl font-bold transition-all ${viewMode === 'history' ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50'}`}>
          History
        </button>
      </div>

      <AnimatePresence mode='wait'>
        {viewMode === 'give' && (
          <motion.div key="give" variants={item} initial="hidden" animate="show" exit="hidden">
            <div className="text-center space-y-3 mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Make an Offering
              </h2>
              <p className="text-slate-600 max-w-sm mx-auto text-sm">
                Select providing types and amounts. You can give to multiple categories at once.
              </p>
            </div>

            <form onSubmit={handleGiveSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-3">
                {OFFERING_TYPES.map((type, index) => <motion.div key={type.id} initial={{
                  opacity: 0, x: -20
                }} animate={{
                  opacity: 1, x: 0
                }} transition={{
                  delay: index * 0.05
                }} className={`relative p-4 rounded-2xl border-2 transition-all ${newOfferings[type.id] && parseFloat(newOfferings[type.id]) > 0 ? 'border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg shadow-amber-500/20' : 'border-slate-200 bg-white hover:border-amber-300'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                      {currency === 'ZMW' ? <span className="text-xl font-bold text-white font-sans">K</span> : <DollarSignIcon className="w-6 h-6 text-white" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 text-sm mb-1">
                        {type.name}
                      </h3>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">
                          {currency === 'USD' ? '$' : 'K'}
                        </span>
                        <input type="number" step="0.01" value={newOfferings[type.id]} onChange={e => handleAmountChange(type.id, e.target.value)} placeholder="0.00" className="w-full pl-8 pr-3 py-2 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-lg font-semibold transition-all" />
                      </div>
                    </div>
                  </div>
                </motion.div>)}
              </div>

              <motion.button type="submit" disabled={totalNewAmount === 0} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
                <SparklesIcon className="w-5 h-5" />
                Proceed to Payment {totalNewAmount > 0 ? `(${currency === 'USD' ? '$' : 'K'}${totalNewAmount.toFixed(2)})` : ''}
              </motion.button>
            </form>
          </motion.div>
        )}

        {viewMode === 'today' && (
          <motion.div key="today" variants={item} initial="hidden" animate="show" exit="hidden">
            {/* Date Selector */}
            <div className="space-y-2 mb-6">
              <label className="block text-sm font-semibold text-slate-700">
                Select Date
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all bg-white font-medium" />
              </div>
            </div>

            {/* Total Summary */}
            <motion.div whileHover={{ scale: 1.02 }} className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-8 text-white shadow-2xl mb-6">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <SparklesIcon className="w-5 h-5" />
                  <span className="text-sm font-bold opacity-90 uppercase tracking-wide">
                    Total for {selectedDate}
                  </span>
                </div>
                <p className="text-5xl font-bold mb-3">
                  {currency === 'USD' ? '$' : 'K'}{totalToday.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  <TrendingUpIcon className="w-4 h-4" />
                  <p className="text-sm font-semibold opacity-90">
                    {todayOfferings.length} offerings recorded
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Offerings List */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-lg">
                Offerings for {selectedDate}
              </h3>
              {todayOfferings.length === 0 ? <div className="text-center py-12 text-slate-500">
                {currency === 'ZMW' ? <span className="text-5xl font-bold opacity-30 block mb-3 font-sans">K</span> : <DollarSignIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />}
                <p>No offerings recorded for this date</p>
              </div> : todayOfferings.map(offering => <motion.div key={offering.id} variants={item} whileHover={{ x: 4 }} className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-emerald-200 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-lg mb-1">
                      {offering.type}
                    </h4>
                    {isTreasurer && <div className="flex items-center gap-2 text-sm text-slate-600 mt-2">
                      <UserIcon className="w-4 h-4" />
                      <span className="font-medium">
                        {offering.userName}
                      </span>
                    </div>}
                  </div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    {currency === 'USD' ? '$' : 'K'}{offering.amount.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-bold rounded-xl shadow-lg`}>
                    {offering.method}
                  </span>
                </div>
              </motion.div>)}
            </div>
          </motion.div>
        )}

        {viewMode === 'history' && (
          <motion.div key="history" variants={item} initial="hidden" animate="show" exit="hidden">
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">
                {isTreasurer ? 'All Offerings History' : 'My Giving History'}
              </h3>
              {Object.entries(offeringsByType).length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  {currency === 'ZMW' ? <span className="text-5xl font-bold opacity-30 block mb-3 font-sans">K</span> : <DollarSignIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />}
                  <p>No history found</p>
                </div>
              ) : Object.entries(offeringsByType).map(([type, typeOfferings]) => {
                const typeTotal = typeOfferings.reduce((sum, o) => sum + o.amount, 0);
                return <motion.div key={type} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border-2 border-slate-200 rounded-2xl p-6 space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-slate-900 text-lg">{type}</h4>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">
                        {currency === 'USD' ? '$' : 'K'}{typeTotal.toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-600">
                        {typeOfferings.length} offerings
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {typeOfferings.slice(0, 5).map(offering => <div key={offering.id} className="bg-slate-50 rounded-xl p-3 flex items-center justify-between">
                      <div>
                        {isTreasurer && <p className="font-semibold text-slate-900 text-sm">
                          {offering.userName}
                        </p>}
                        <p className="text-xs text-slate-600">
                          {offering.date} • {offering.method}
                        </p>
                      </div>
                      <p className="font-bold text-emerald-600">
                        {currency === 'USD' ? '$' : 'K'}{offering.amount.toLocaleString()}
                      </p>
                    </div>)}
                  </div>
                </motion.div>;
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div >

    {/* Payment Prompt Modal */}
    <AnimatePresence>
      {isPaymentPromptOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setIsPaymentPromptOpen(false)}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-sm w-full space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Select Payment Method</h3>
              <p className="text-slate-600">How would you like to pay?</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <button onClick={() => completePayment('Card')} className="p-4 border-2 border-slate-200 rounded-2xl flex items-center gap-4 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <CreditCardIcon className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-700">Bank Card</span>
              </button>

              <button onClick={() => completePayment('Mobile Money')} className="p-4 border-2 border-slate-200 rounded-2xl flex items-center gap-4 hover:border-amber-500 hover:bg-amber-50 transition-all group">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <SmartphoneIcon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block font-bold text-slate-700">Mobile Money</span>
                  <span className="text-xs text-slate-500">Airtel / MTN</span>
                </div>
              </button>

              <button onClick={() => completePayment('PayPal')} className="p-4 border-2 border-slate-200 rounded-2xl flex items-center gap-4 hover:border-indigo-500 hover:bg-indigo-50 transition-all group">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <GlobeIcon className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-700">PayPal</span>
              </button>
            </div>

            <button onClick={() => setIsPaymentPromptOpen(false)} className="w-full py-3 text-slate-500 font-semibold hover:text-slate-700">
              Cancel
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

  </>;
}