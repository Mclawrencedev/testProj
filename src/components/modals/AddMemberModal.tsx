import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlusIcon, MailIcon, PhoneIcon, CheckCircleIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  editMember?: any;
  initialData?: {
    name?: string;
    email?: string;
    phone?: string;
  };
}
export function AddMemberModal({
  isOpen,
  onClose,
  editMember,
  initialData
}: AddMemberModalProps) {
  const {
    addMember,
    updateMember
  } = useData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');
  const [isBaptized, setIsBaptized] = useState(false);
  const [isCommittee, setIsCommittee] = useState(false);
  const [isYouth, setIsYouth] = useState(false);
  // Update form when editMember or initialData changes
  useEffect(() => {
    if (editMember) {
      setName(editMember.name || '');
      setEmail(editMember.email || '');
      setPhone(editMember.phone || '');
      setStatus(editMember.status || 'Active');
      setIsBaptized(editMember.isBaptized || false);
      setIsCommittee(editMember.isCommittee || false);
      setIsYouth(editMember.isYouth || false);
    } else if (initialData) {
      setName(initialData.name || '');
      setEmail(initialData.email || '');
      setPhone(initialData.phone || '');
      // Reset others
      setStatus('Active');
      setIsBaptized(false);
      setIsCommittee(false);
      setIsYouth(false);
    } else {
      // Reset form when not editing
      setName('');
      setEmail('');
      setPhone('');
      setStatus('Active');
      setIsBaptized(false);
      setIsCommittee(false);
      setIsYouth(false);
    }
  }, [editMember, initialData, isOpen]); // Added isOpen to ensure reset when opening empty
  // ... rest of file

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editMember) {
      updateMember(editMember.id, {
        name,
        email,
        phone,
        status,
        isBaptized,
        isCommittee,
        isYouth
      });
    } else {
      const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
      addMember({
        name,
        email,
        phone,
        status,
        joinDate: new Date().toISOString().split('T')[0],
        avatar: initials,
        isBaptized,
        isCommittee,
        isYouth
      });
    }
    onClose();
  };

  return <AnimatePresence>
    {isOpen && <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-slate-900">
            {editMember ? 'Edit Member' : 'Add New Member'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Email
            </label>
            <div className="relative">
              <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Phone
            </label>
            <div className="relative">
              <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 123-4567"
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Status
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['Active', 'Inactive'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`px-4 py-3 rounded-xl font-semibold transition-all ${status === s
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* New Fields */}
          <div className="space-y-3 pt-2">
            <label className="block text-sm font-semibold text-slate-700">
              Member Attributes
            </label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setIsBaptized(!isBaptized)}
                className={`w-full px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-between ${isBaptized
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                <span>Baptized Member</span>
                {isBaptized && <CheckCircleIcon className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsCommittee(!isCommittee)}
                className={`w-full px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-between ${isCommittee
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                <span>Committee Member</span>
                {isCommittee && <CheckCircleIcon className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsYouth(!isYouth)}
                className={`w-full px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-between ${isYouth
                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                <span>Youth Member</span>
                {isYouth && <CheckCircleIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
              <UserPlusIcon className="w-5 h-5" />
              {editMember ? 'Update' : 'Add Member'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}