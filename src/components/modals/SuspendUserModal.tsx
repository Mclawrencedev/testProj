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
  const [reason, setReason] = useState('');
  const [durationType, setDurationType] = useState<'permanent' | 'temporary'>('permanent');
  const [durationValue, setDurationValue] = useState('');
  const [durationUnit, setDurationUnit] = useState<'days' | 'weeks'>('days');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !member) return;
    if (member.isSuspended) {
      unsuspendUser(member.id);
    } else {
      const duration = durationType === 'temporary' && durationValue ? {
        type: durationType,
        days: durationUnit === 'weeks' ? parseInt(durationValue) * 7 : parseInt(durationValue)
      } : {
        type: 'permanent' as const
      };
      suspendUser(member.id, reason, user.email, duration);
    }
    setReason('');
    setDurationType('permanent');
    setDurationValue('');
    setDurationUnit('days');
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
      }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 max-h-[90vh] overflow-y-auto">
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
                  {member.suspensionEndDate && <p className="text-xs text-red-600">
                      Ends on: {member.suspensionEndDate}
                    </p>}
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

            {!member.isSuspended && <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Suspension Duration
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => setDurationType('permanent')} className={`px-4 py-3 rounded-xl font-semibold transition-all ${durationType === 'permanent' ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      Permanent
                    </button>
                    <button type="button" onClick={() => setDurationType('temporary')} className={`px-4 py-3 rounded-xl font-semibold transition-all ${durationType === 'temporary' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      Temporary
                    </button>
                  </div>
                </div>

                {durationType === 'temporary' && <motion.div initial={{
            opacity: 0,
            height: 0
          }} animate={{
            opacity: 1,
            height: 'auto'
          }} className="space-y-3">
                    <label className="block text-sm font-semibold text-slate-700">
                      Duration
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => setDurationUnit('days')} className={`px-4 py-2 rounded-xl font-semibold transition-all ${durationUnit === 'days' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                        Days
                      </button>
                      <button type="button" onClick={() => setDurationUnit('weeks')} className={`px-4 py-2 rounded-xl font-semibold transition-all ${durationUnit === 'weeks' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                        Weeks
                      </button>
                    </div>
                    <input type="number" value={durationValue} onChange={e => setDurationValue(e.target.value)} placeholder={`Enter number of ${durationUnit}`} min="1" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none font-medium transition-all" required />
                    <p className="text-xs text-slate-500">
                      Suspension will automatically end after{' '}
                      {durationValue || '0'} {durationUnit}
                      {durationUnit === 'weeks' && durationValue ? ` (${parseInt(durationValue) * 7} days)` : ''}
                    </p>
                  </motion.div>}

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Reason for Suspension
                  </label>
                  <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Enter detailed reason..." rows={4} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-red-500 focus:ring-4 focus:ring-red-500/10 focus:outline-none font-medium transition-all resize-none" required />
                </div>

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={member.role === 'admin' || durationType === 'temporary' && !durationValue} className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                    <ShieldOffIcon className="w-5 h-5" />
                    Suspend User
                  </button>
                </div>
              </form>}

            {member.isSuspended && <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button onClick={handleSubmit} className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5" />
                  Unsuspend User
                </button>
              </div>}
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}