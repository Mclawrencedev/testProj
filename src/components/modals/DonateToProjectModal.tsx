import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSignIcon, HeartIcon, UserIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { PaymentPromptModal } from './PaymentPromptModal';

interface DonateToProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: string;
    name: string;
    location: string;
    gradient: string;
  } | null;
}

export function DonateToProjectModal({
  isOpen,
  onClose,
  project
}: DonateToProjectModalProps) {
  const { addDonation, currency } = useData();
  const { user } = useAuth();

  const [amount, setAmount] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [isPaymentPromptOpen, setIsPaymentPromptOpen] = useState(false);

  const isGuest = user?.role === 'guest';
  const currencySymbol = currency === 'USD' ? '$' : 'K';

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    setIsPaymentPromptOpen(true);
  };

  const completePayment = (method: string) => {
    if (!user || !project) return;

    const finalName = isGuest ? (isAnonymous ? 'Anonymous' : donorName || 'Anonymous') : user.name;

    addDonation({
      userId: user.email,
      userName: finalName,
      projectId: project.id,
      projectName: project.name,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      isAnonymous: isGuest ? isAnonymous : false
    });

    setAmount('');
    setDonorName('');
    setIsAnonymous(false);
    setIsPaymentPromptOpen(false);
    onClose();
    alert(`Thank you for your ${currencySymbol}${amount} donation via ${method}!`);
  };

  const handleCloseAll = () => {
    setAmount('');
    setDonorName('');
    setIsAnonymous(false);
    setIsPaymentPromptOpen(false);
    onClose();
  };

  if (!project) return null;

  return <>
    <AnimatePresence>
      {isOpen && !isPaymentPromptOpen && <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
        onClick={handleCloseAll}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-slate-900">
              Support Project
            </h3>
            <button onClick={handleCloseAll} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Project Info */}
          <div className={`bg-gradient-to-br ${project.gradient} rounded-2xl p-6 text-white`}>
            <h4 className="font-bold text-xl mb-2">{project.name}</h4>
            <p className="text-white/90 text-sm">{project.location}</p>
          </div>

          <form onSubmit={handleProceedToPayment} className="space-y-5">
            {/* Logged-in User Info */}
            {!isGuest && <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600">
                    Donating as
                  </p>
                  <p className="font-bold text-slate-900">{user?.name}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                Your donation will be recorded under your name for tracking and receipts.
              </p>
            </div>}

            {/* Guest Options */}
            {isGuest && <>
              {/* Anonymous Toggle */}
              <label className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl cursor-pointer border-2 border-amber-200">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={e => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 rounded accent-amber-600"
                />
                <div className="flex-1">
                  <span className="font-semibold text-slate-900 block">
                    Donate Anonymously
                  </span>
                  <span className="text-xs text-slate-600">
                    Your name won't be displayed publicly
                  </span>
                </div>
              </label>

              {/* Donor Name */}
              {!isAnonymous && <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <label className="block text-sm font-semibold text-slate-700">
                  Your Name (Optional)
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={donorName}
                    onChange={e => setDonorName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none transition-all font-medium"
                  />
                </div>
              </motion.div>}
            </>}

            {/* Amount */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Donation Amount
              </label>
              <div className="relative">
                {currency === 'ZMW' ?
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-400 font-sans">K</span> :
                  <DollarSignIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                }
                <input
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-14 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none text-xl font-semibold transition-all"
                  required
                />
              </div>
            </div>

            {/* Quick Amounts */}
            <div className="grid grid-cols-4 gap-2">
              {[25, 50, 100, 250].map(quickAmount => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount.toString())}
                  className="px-3 py-2 bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700 rounded-xl text-sm font-semibold transition-all"
                >
                  {currencySymbol}{quickAmount}
                </button>
              ))}
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleCloseAll}
                className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!amount || parseFloat(amount) <= 0}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <HeartIcon className="w-5 h-5" fill="white" />
                Donate
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>}
    </AnimatePresence>


    <PaymentPromptModal
      isOpen={isPaymentPromptOpen}
      onClose={() => setIsPaymentPromptOpen(false)}
      onComplete={completePayment}
      amount={amount}
    />
  </>;
}