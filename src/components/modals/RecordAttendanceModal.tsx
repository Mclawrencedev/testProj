import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UsersIcon, CheckCircleIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
interface RecordAttendanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: any;
}
export function RecordAttendanceModal({
  isOpen,
  onClose,
  event
}: RecordAttendanceModalProps) {
  const {
    recordAttendance
  } = useData();
  const {
    user
  } = useAuth();
  const [actual, setActual] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !event) return;
    recordAttendance(event.id, parseInt(actual), [], user.email);
    setActual('');
    onClose();
  };
  if (!event) return null;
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
                Record Attendance
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Event Info */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6">
              <h4 className="font-bold text-slate-900 text-xl mb-2">
                {event.eventName}
              </h4>
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <span>{event.date}</span>
                <span>•</span>
                <span>{event.time}</span>
                <span>•</span>
                <span className="font-semibold">
                  Expected: {event.expected}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Actual Attendance Count */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Actual Attendance
                </label>
                <div className="relative">
                  <UsersIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                  <input type="number" value={actual} onChange={e => setActual(e.target.value)} placeholder="0" className="w-full pl-14 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none text-2xl font-bold transition-all" required min="0" />
                </div>
              </div>

              {/* Comparison */}
              {actual && <div className="bg-slate-50 rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">
                        Attendance Rate
                      </p>
                      <p className="text-3xl font-bold text-slate-900">
                        {Math.round(parseInt(actual) / event.expected * 100)}%
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-600">Difference</p>
                      <p className={`text-2xl font-bold ${parseInt(actual) >= event.expected ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {parseInt(actual) >= event.expected ? '+' : ''}
                        {parseInt(actual) - event.expected}
                      </p>
                    </div>
                  </div>
                </div>}

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5" />
                  Record Attendance
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}