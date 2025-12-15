import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSignIcon, CheckCircleIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
interface AddOfferingModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const OFFERING_TYPES = ['Tithes & Offerings', 'Building Fund', 'Missions', 'Special Offering', 'Youth Ministry', 'Benevolence Fund', 'Music Ministry', 'Other'];
export function AddOfferingModal({
  isOpen,
  onClose
}: AddOfferingModalProps) {
  const {
    addOffering
  } = useData();
  const {
    user
  } = useAuth();
  const [offeringType, setOfferingType] = useState(OFFERING_TYPES[0]);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Cash');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    addOffering({
      userId: user.email,
      userName: user.name,
      type: offeringType,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      method
    });
    setAmount('');
    setOfferingType(OFFERING_TYPES[0]);
    setMethod('Cash');
    onClose();
  };
  return <AnimatePresence>
      {isOpen && <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={onClose}>
          <motion.div initial={{
        scale: 0.9,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} exit={{
        scale: 0.9,
        opacity: 0
      }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                Record Offering
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Offering Type */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Offering Type
                </label>
                <select value={offeringType} onChange={e => setOfferingType(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none font-medium transition-all bg-white" required>
                  {OFFERING_TYPES.map(type => <option key={type} value={type}>
                      {type}
                    </option>)}
                </select>
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Amount
                </label>
                <div className="relative">
                  <DollarSignIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none text-lg font-semibold transition-all" required />
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Cash', 'Check', 'Online'].map(m => <button key={m} type="button" onClick={() => setMethod(m)} className={`px-4 py-3 rounded-xl font-semibold transition-all ${method === m ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      {m}
                    </button>)}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5" />
                  Record
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}