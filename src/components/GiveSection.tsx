import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { DollarSignIcon, HeartIcon, CheckCircleIcon, SparklesIcon, PlusIcon, MinusIcon } from 'lucide-react';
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
export function GiveSection() {
  const {
    addOffering
  } = useData();
  const {
    user
  } = useAuth();
  const [offerings, setOfferings] = useState<Record<string, string>>(OFFERING_TYPES.reduce((acc, type) => ({
    ...acc,
    [type.id]: ''
  }), {}));
  const [method, setMethod] = useState('Cash');
  const handleAmountChange = (typeId: string, value: string) => {
    setOfferings(prev => ({
      ...prev,
      [typeId]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    // Submit all non-empty offerings
    Object.entries(offerings).forEach(([typeId, amount]) => {
      if (amount && parseFloat(amount) > 0) {
        const offeringType = OFFERING_TYPES.find(t => t.id === typeId);
        if (offeringType) {
          addOffering({
            userId: user.email,
            userName: user.name,
            type: offeringType.name,
            amount: parseFloat(amount),
            date: new Date().toISOString().split('T')[0],
            method
          });
        }
      }
    });
    // Reset form
    setOfferings(OFFERING_TYPES.reduce((acc, type) => ({
      ...acc,
      [type.id]: ''
    }), {}));
    setMethod('Cash');
    alert('Offerings submitted successfully!');
  };
  const totalAmount = Object.values(offerings).reduce((sum, amount) => {
    return sum + (amount ? parseFloat(amount) : 0);
  }, 0);
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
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
      <motion.div variants={item} className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl shadow-lg shadow-amber-500/30">
          <HeartIcon className="w-10 h-10 text-white" fill="white" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
          Make an Offering
        </h2>
        <p className="text-slate-600 max-w-sm mx-auto">
          Enter amounts for one or more offering types. You can give to multiple
          categories at once.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Offering Types Grid */}
        <motion.div variants={item} className="space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            Select Offering Types & Amounts
          </label>
          <div className="grid grid-cols-1 gap-3">
            {OFFERING_TYPES.map((type, index) => <motion.div key={type.id} initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: index * 0.05
          }} className={`relative p-4 rounded-2xl border-2 transition-all ${offerings[type.id] && parseFloat(offerings[type.id]) > 0 ? 'border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg shadow-amber-500/20' : 'border-slate-200 bg-white hover:border-amber-300'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                    <DollarSignIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-sm mb-1">
                      {type.name}
                    </h3>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">
                        $
                      </span>
                      <input type="number" step="0.01" value={offerings[type.id]} onChange={e => handleAmountChange(type.id, e.target.value)} placeholder="0.00" className="w-full pl-8 pr-3 py-2 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-lg font-semibold transition-all" />
                    </div>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </motion.div>

        {/* Total Amount Display */}
        {totalAmount > 0 && <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 text-center">
            <p className="text-sm font-semibold text-amber-900 mb-2">
              Total Amount
            </p>
            <p className="text-4xl font-bold text-amber-600">
              ${totalAmount.toFixed(2)}
            </p>
          </motion.div>}

        {/* Payment Method */}
        <motion.div variants={item} className="space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            Payment Method
          </label>
          <div className="grid grid-cols-3 gap-2">
            {['Cash', 'Check', 'Online'].map(m => <button key={m} type="button" onClick={() => setMethod(m)} className={`px-4 py-3 rounded-xl font-semibold transition-all ${method === m ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {m}
              </button>)}
          </div>
        </motion.div>

        {/* Submit Button */}
        <motion.button type="submit" disabled={totalAmount === 0} variants={item} whileHover={{
        scale: totalAmount > 0 ? 1.02 : 1
      }} whileTap={{
        scale: totalAmount > 0 ? 0.98 : 1
      }} className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
          <SparklesIcon className="w-5 h-5" />
          Submit {totalAmount > 0 ? `$${totalAmount.toFixed(2)}` : 'Offerings'}
        </motion.button>

        <motion.p variants={item} className="text-xs text-center text-slate-500 flex items-center justify-center gap-2">
          <CheckCircleIcon className="w-4 h-4" />
          Secure submission • Tax receipts provided
        </motion.p>
      </form>
    </motion.div>;
}