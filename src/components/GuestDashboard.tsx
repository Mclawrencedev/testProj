import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { LogOutIcon, UserIcon, DollarSignIcon, HeartIcon, CheckCircleIcon, CreditCardIcon, SmartphoneIcon, GlobeIcon } from 'lucide-react';
import { ProjectsSection } from './ProjectsSection';

export function GuestDashboard() {
  const {
    user,
    logout
  } = useAuth();
  const { addOffering, currency } = useData();

  const [showDonationForm, setShowDonationForm] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [amount, setAmount] = useState('');
  const [isPaymentPromptOpen, setIsPaymentPromptOpen] = useState(false);

  const handleDonateClean = () => {
    setShowDonationForm(false);
    setDonorName('');
    setAmount('');
    setIsAnonymous(false);
  };

  const handleProceedToPayment = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setShowDonationForm(false);
    setIsPaymentPromptOpen(true);
  };

  const completePayment = (method: string) => {
    addOffering({
      userId: user?.email || 'guest',
      userName: isAnonymous ? 'Anonymous' : (donorName || user?.name || 'Guest'),
      type: 'Mission Support',
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      method: method,
      currency
    });

    setIsPaymentPromptOpen(false);
    setDonorName('');
    setAmount('');
    setIsAnonymous(false);
    alert(`Donation submitted successfully via ${method}! Thank you for your support.`);
  };

  return <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col">
      <motion.header initial={{
        y: -20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-6 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <HeartIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Church Connect</h1>
              <p className="text-amber-100 text-sm">Guest Access</p>
            </div>
          </div>
          <motion.button whileTap={{
            scale: 0.95
          }} onClick={logout} className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors">
            <LogOutIcon className="w-5 h-5" />
          </motion.button>
        </div>
        <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full inline-flex items-center gap-2">
          <UserIcon className="w-4 h-4" />
          <span className="text-xs font-bold">Guest Donor</span>
        </div>
      </motion.header>

      {/* Donation Form Modal */}
      <AnimatePresence>
        {showDonationForm && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={handleDonateClean}>
          <motion.div initial={{
            scale: 0.9,
            opacity: 0
          }} animate={{
            scale: 1,
            opacity: 1
          }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-lg mb-4">
                <HeartIcon className="w-8 h-8 text-white" fill="white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Make a Donation
              </h3>
              <p className="text-slate-600 mt-2">
                Support our mission projects
              </p>
            </div>

            <div className="space-y-4">
              {/* Anonymous Toggle */}
              <label className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl cursor-pointer">
                <input type="checkbox" checked={isAnonymous} onChange={e => setIsAnonymous(e.target.checked)} className="w-5 h-5 rounded accent-amber-600" />
                <span className="font-semibold text-slate-700">
                  Donate Anonymously
                </span>
              </label>

              {/* Donor Name */}
              {!isAnonymous && <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Your Name
                </label>
                <input type="text" value={donorName} onChange={e => setDonorName(e.target.value)} placeholder="Enter your name" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none transition-all" />
              </div>}

              {/* Amount */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Amount
                </label>
                <div className="relative">
                  {currency === 'ZMW' ? <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400 font-sans">K</span> : <DollarSignIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />}
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none text-lg font-semibold transition-all" />
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={handleDonateClean} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button onClick={handleProceedToPayment} className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5" />
                  Donate
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>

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

      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Welcome Message */}
          <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-6 text-center">
            <HeartIcon className="w-12 h-12 text-amber-600 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Welcome, Guest!
            </h2>
            <p className="text-slate-600">
              Thank you for your interest in supporting our mission projects.
              Your generosity makes a difference.
            </p>
          </motion.div>

          {/* Quick Donate Button */}
          <motion.button whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={() => setShowDonationForm(true)} className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-amber-500/30 hover:shadow-2xl transition-all flex items-center justify-center gap-3 text-lg">
            <HeartIcon className="w-6 h-6" fill="white" />
            Make a Donation
          </motion.button>
        </div>

        <ProjectsSection isGuestMode={true} />
      </div>
    </div>
  </div>;
}