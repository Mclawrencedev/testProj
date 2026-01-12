import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUpIcon, DollarSignIcon, UsersIcon, CalendarIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
interface ViewReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportType: 'financial' | 'attendance' | 'membership' | null;
}
export function ViewReportModal({
  isOpen,
  onClose,
  reportType
}: ViewReportModalProps) {
  const {
    offerings,
    donations,
    members,
    attendanceEvents
  } = useData();
  if (!reportType) return null;
  const renderFinancialReport = () => {
    const totalOfferings = offerings.reduce((sum, o) => sum + o.amount, 0);
    const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);
    const offeringsByType = offerings.reduce((acc, o) => {
      acc[o.type] = (acc[o.type] || 0) + o.amount;
      return acc;
    }, {} as Record<string, number>);
    return <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-emerald-600 mb-2">
              <DollarSignIcon className="w-5 h-5" />
              <span className="text-sm font-bold">Total Offerings</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              ${totalOfferings.toLocaleString()}
            </p>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-amber-600 mb-2">
              <DollarSignIcon className="w-5 h-5" />
              <span className="text-sm font-bold">Total Donations</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              ${totalDonations.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900">Offerings by Type</h4>
          {Object.entries(offeringsByType).map(([type, amount]) => <div key={type} className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
              <span className="font-semibold text-slate-900">{type}</span>
              <span className="text-xl font-bold text-emerald-600">
                ${amount.toLocaleString()}
              </span>
            </div>)}
        </div>
      </div>;
  };
  const renderAttendanceReport = () => {
    const totalAttendance = attendanceEvents.reduce((sum, a) => sum + (a.actual || 0), 0);
    const avgAttendance = attendanceEvents.length > 0 ? Math.round(totalAttendance / attendanceEvents.length) : 0;
    return <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <UsersIcon className="w-5 h-5" />
              <span className="text-sm font-bold">Avg Attendance</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{avgAttendance}</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-indigo-600 mb-2">
              <CalendarIcon className="w-5 h-5" />
              <span className="text-sm font-bold">Total Events</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {attendanceEvents.length}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900">Recent Attendance</h4>
          {attendanceEvents.slice(0, 5).map(record => <div key={record.id} className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-slate-900">
                  {record.eventName}
                </span>
                <span className="text-xl font-bold text-blue-600">
                  {record.actual || 0}
                </span>
              </div>
              <p className="text-sm text-slate-600">{record.date}</p>
            </div>)}
        </div>
      </div>;
  };
  const renderMembershipReport = () => {
    const activeMembers = members.filter(m => m.status === 'Active').length;
    const inactiveMembers = members.filter(m => m.status === 'Inactive').length;
    return <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-emerald-600 mb-2">
              <UsersIcon className="w-5 h-5" />
              <span className="text-sm font-bold">Active Members</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{activeMembers}</p>
          </div>
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-slate-600 mb-2">
              <UsersIcon className="w-5 h-5" />
              <span className="text-sm font-bold">Inactive Members</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {inactiveMembers}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 text-center">
          <TrendingUpIcon className="w-12 h-12 text-blue-600 mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-600 mb-2">
            Total Membership
          </p>
          <p className="text-5xl font-bold text-slate-900">{members.length}</p>
        </div>
      </div>;
  };
  const titles = {
    financial: 'Monthly Financial Summary',
    attendance: 'Attendance Report',
    membership: 'Membership Growth'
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
      }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                {titles[reportType]}
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportType === 'financial' && renderFinancialReport()}
            {reportType === 'attendance' && renderAttendanceReport()}
            {reportType === 'membership' && renderMembershipReport()}
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}