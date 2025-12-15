import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircleIcon, CheckCircleIcon, ShieldOffIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
interface SuspendUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: any;
}
const SUSPENSION_REASONS = ['Violation of church policies', 'Inappropriate behavior', 'Financial misconduct', 'Attendance issues', 'Requested by member', 'Other'];
export function SuspendUserModal({
  isOpen,
  onClose,
  member
}: SuspendUserModalProps) {
  const {
    suspendUser,
    unsuspendUser
  } = useData();
  const {
    user
  } = useAuth();
  const [reason, setReason] = useState(SUSPENSION_REASONS[0]);
  const [customReason, setCustomReason] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !member) return;
    // Prevent suspending admin
    if (member.role === 'admin') {
      alert('Cannot suspend admin users');
      return;
    }
    const finalReason = reason === 'Other' ? customReason : reason;
    if (member.isSuspended) {
      unsuspendUser(member.id);
    } else {
      suspendUser(member.id, finalReason, user.email);
    }
    setReason(SUSPENSION_REASONS[0]);
    setCustomReason('');
    onClose();
  };
  if (!member) return null;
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
      }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                {member.isSuspended ? 'Unsuspend User' : 'Suspend User'}
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Member Info */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                  {member.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    {member.name}
                  </h4>
                  <p className="text-sm text-slate-600">{member.email}</p>
                </div>
              </div>
              {member.isSuspended && <div className="bg-red-100 border-2 border-red-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-red-900 mb-1">
                    Currently Suspended
                  </p>
                  <p className="text-xs text-red-700">
                    Reason: {member.suspensionReason}
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    Suspended on: {member.suspendedDate}
                  </p>
                </div>}
            </div>

            {/* Admin Protection Notice */}
            {member.role === 'admin' && <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3">
                <AlertCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-red-900 text-sm">
                    Admin Protection
                  </p>
                  <p className="text-xs text-red-700 mt-1">
                    Admin users cannot be suspended.
                  </p>
                </div>
              </div>}

            {!member.isSuspended ? <form onSubmit={handleSubmit} className="space-y-5">
                {/* Warning */}
                <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                  <AlertCircleIcon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-900 text-sm">
                      Suspension Warning
                    </p>
                    <p className="text-xs text-amber-700 mt-1">
                      This user will be unable to log in and their status will
                      be set to Inactive.
                    </p>
                  </div>
                </div>

                {/* Reason Selection */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Suspension Reason
                  </label>
                  <select value={reason} onChange={e => setReason(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-red-500 focus:ring-4 focus:ring-red-500/10 focus:outline-none font-medium transition-all bg-white">
                    {SUSPENSION_REASONS.map(r => <option key={r} value={r}>
                        {r}
                      </option>)}
                  </select>
                </div>

                {/* Custom Reason */}
                {reason === 'Other' && <motion.div initial={{
            opacity: 0,
            height: 0
          }} animate={{
            opacity: 1,
            height: 'auto'
          }} className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Specify Reason
                    </label>
                    <textarea value={customReason} onChange={e => setCustomReason(e.target.value)} placeholder="Enter suspension reason..." rows={3} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-red-500 focus:ring-4 focus:ring-red-500/10 focus:outline-none font-medium transition-all resize-none" required />
                  </motion.div>}

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={member.role === 'admin' || reason === 'Other' && !customReason} className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                    <ShieldOffIcon className="w-5 h-5" />
                    Suspend User
                  </button>
                </div>
              </form> : <form onSubmit={handleSubmit} className="space-y-5">
                {/* Unsuspend Confirmation */}
                <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-900 text-sm">
                      Restore Access
                    </p>
                    <p className="text-xs text-emerald-700 mt-1">
                      This user will regain access to their account and status
                      will be set to Active.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                    <CheckCircleIcon className="w-5 h-5" />
                    Unsuspend User
                  </button>
                </div>
              </form>}
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}