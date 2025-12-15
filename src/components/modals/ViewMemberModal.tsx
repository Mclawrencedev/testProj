import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MailIcon, PhoneIcon, CalendarIcon, DollarSignIcon, HeartIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
interface ViewMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: any;
}
export function ViewMemberModal({
  isOpen,
  onClose,
  member
}: ViewMemberModalProps) {
  const {
    offerings,
    donations
  } = useData();
  if (!member) return null;
  // Filter contributions for this member
  const memberOfferings = offerings.filter(o => o.userId === member.email);
  const memberDonations = donations.filter(d => d.userId === member.email);
  const totalOfferings = memberOfferings.reduce((sum, o) => sum + o.amount, 0);
  const totalDonations = memberDonations.reduce((sum, d) => sum + d.amount, 0);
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
      }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                Member Details
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Member Info */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  {member.avatar}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900">
                    {member.name}
                  </h4>
                  <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full mt-1 ${member.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {member.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-white rounded-xl p-3">
                  <MailIcon className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">
                    {member.email}
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-white rounded-xl p-3">
                  <PhoneIcon className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">
                    {member.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-white rounded-xl p-3 md:col-span-2">
                  <CalendarIcon className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">
                    Joined: {member.joinDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Contribution Summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-emerald-600 mb-2">
                  <DollarSignIcon className="w-5 h-5" />
                  <span className="text-sm font-bold">Total Offerings</span>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  ${totalOfferings.toLocaleString()}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  {memberOfferings.length} offerings
                </p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-amber-600 mb-2">
                  <HeartIcon className="w-5 h-5" />
                  <span className="text-sm font-bold">Total Donations</span>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  ${totalDonations.toLocaleString()}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  {memberDonations.length} donations
                </p>
              </div>
            </div>

            {/* Offering History */}
            {memberOfferings.length > 0 && <div className="space-y-3">
                <h4 className="font-bold text-slate-900 text-lg">
                  Offering History
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {memberOfferings.map(offering => <div key={offering.id} className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {offering.type}
                        </p>
                        <p className="text-sm text-slate-600">
                          {offering.date} • {offering.method}
                        </p>
                      </div>
                      <p className="text-xl font-bold text-emerald-600">
                        ${offering.amount.toLocaleString()}
                      </p>
                    </div>)}
                </div>
              </div>}

            {/* Donation History */}
            {memberDonations.length > 0 && <div className="space-y-3">
                <h4 className="font-bold text-slate-900 text-lg">
                  Donation History
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {memberDonations.map(donation => <div key={donation.id} className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {donation.projectName}
                        </p>
                        <p className="text-sm text-slate-600">
                          {donation.date}
                        </p>
                      </div>
                      <p className="text-xl font-bold text-amber-600">
                        ${donation.amount.toLocaleString()}
                      </p>
                    </div>)}
                </div>
              </div>}
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}