import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldIcon, CheckCircleIcon, AlertCircleIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
interface ChangeRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: any;
}
const ROLES = [{
  value: 'member',
  label: 'Member',
  description: 'Regular church member',
  color: 'from-slate-500 to-slate-600'
}, {
  value: 'pastor',
  label: 'Pastor',
  description: 'Leadership - Full ministry access',
  color: 'from-indigo-500 to-purple-600'
}, {
  value: 'secretary',
  label: 'Secretary',
  description: 'Leadership - Admin, scheduling & attendance',
  color: 'from-sky-500 to-blue-600'
}, {
  value: 'treasurer',
  label: 'Treasurer',
  description: 'Leadership - Financial management',
  color: 'from-emerald-500 to-teal-600'
}];
export function ChangeRoleModal({
  isOpen,
  onClose,
  member
}: ChangeRoleModalProps) {
  const {
    changeUserRole,
    updateMember
  } = useData();
  const {
    user
  } = useAuth();
  const [selectedRole, setSelectedRole] = useState(member?.role || 'member');
  const [isCommittee, setIsCommittee] = useState(member?.isCommittee || false);
  const [isBaptized, setIsBaptized] = useState(member?.isBaptized || false);
  const [isYouth, setIsYouth] = useState(member?.isYouth || false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !member) return;

    // Prevent changing admin role logic...
    if (member.role === 'admin') {
      alert('Cannot change admin role');
      return;
    }

    // Update Role
    if (selectedRole !== member.role) {
      changeUserRole(member.id, selectedRole as any, user.email);
    }

    // Update Privileges
    if (
      isCommittee !== member.isCommittee ||
      isBaptized !== member.isBaptized ||
      isYouth !== member.isYouth
    ) {
      updateMember(member.id, {
        isCommittee,
        isBaptized,
        isYouth
      });
    }

    onClose();
  };

  if (!member) return null;
  const isPromoting = ROLES.findIndex(r => r.value === selectedRole) > ROLES.findIndex(r => r.value === member.role);


  const hasChanges = selectedRole !== member.role ||
    isCommittee !== member.isCommittee ||
    isBaptized !== member.isBaptized ||
    isYouth !== member.isYouth;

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
            Manage Role & Privileges
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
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
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">Current Role:</span>
            <span className="px-3 py-1 bg-slate-200 text-slate-900 text-sm font-bold rounded-full capitalize">
              {member.role || 'member'}
            </span>
          </div>
        </div>

        {/* Admin Protection Notice */}
        {member.role === 'admin' && (
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-900 text-sm">
                Admin Role Protected
              </p>
              <p className="text-xs text-red-700 mt-1">
                Admin roles cannot be changed for security reasons.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Role Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700">
              Role Assignment
            </label>
            <div className="space-y-2">
              {ROLES.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  disabled={member.role === 'admin'}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${selectedRole === role.value
                    ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-lg'
                    : 'border-slate-200 hover:border-indigo-300 bg-white'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 bg-gradient-to-br ${role.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}
                    >
                      <ShieldIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 mb-1">
                        {role.label}
                      </h4>
                      <p className="text-xs text-slate-600">
                        {role.description}
                      </p>
                    </div>
                    {selectedRole === role.value && (
                      <CheckCircleIcon className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Privileges / Attributes */}
          <div className="space-y-3 pt-2">
            <label className="block text-sm font-semibold text-slate-700">
              Additional Privileges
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

          {/* Change Indicator */}
          {selectedRole !== member.role && member.role !== 'admin' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-4 ${isPromoting
                ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200'
                : 'bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200'
                }`}
            >
              <p
                className={`text-sm font-semibold ${isPromoting ? 'text-emerald-900' : 'text-amber-900'
                  }`}
              >
                {isPromoting ? '⬆️ Promoting' : '⬇️ Demoting'} from{' '}
                <span className="capitalize">
                  {member.role || 'member'}
                </span>{' '}
                to <span className="capitalize">{selectedRole}</span>
              </p>
            </motion.div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!hasChanges || member.role === 'admin'}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCircleIcon className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}