import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarIcon, UsersIcon, ClockIcon, CheckCircleIcon, ShieldIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const EVENT_TYPES = ['Service', 'Bible Study', 'Prayer Meeting', 'Youth Group', 'Choir Practice', 'Committee Meeting', 'Special Event', 'Other'];
export function CreateEventModal({
  isOpen,
  onClose
}: CreateEventModalProps) {
  const {
    addAttendanceEvent
  } = useData();
  const {
    user
  } = useAuth();
  const [eventName, setEventName] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [otherEventType, setOtherEventType] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [expected, setExpected] = useState('');
  const [trackingMethod, setTrackingMethod] = useState<'manual' | 'automatic'>('manual');
  const [attendeeRestriction, setAttendeeRestriction] = useState<'all' | 'baptized' | 'committee'>('all');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    addAttendanceEvent({
      eventName,
      eventType: eventType === 'Other' ? otherEventType || 'Other' : eventType,
      date,
      time,
      expected: parseInt(expected),
      actual: null,
      attendees: [],
      trackingMethod,
      status: 'scheduled',
      createdBy: user.email,
      attendeeRestriction,
      otherEventType: eventType === 'Other' ? otherEventType : undefined
    });
    // Reset form
    setEventName('');
    setEventType(EVENT_TYPES[0]);
    setOtherEventType('');
    setDate('');
    setTime('');
    setExpected('');
    setTrackingMethod('manual');
    setAttendeeRestriction('all');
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
                Create Event
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Event Name
                </label>
                <input type="text" value={eventName} onChange={e => setEventName(e.target.value)} placeholder="e.g., Sunday Morning Service" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" required />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Event Type
                </label>
                <select value={eventType} onChange={e => setEventType(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all bg-white">
                  {EVENT_TYPES.map(type => <option key={type} value={type}>
                      {type}
                    </option>)}
                </select>
              </div>

              {eventType === 'Other' && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Specify Event Type <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    value={otherEventType} 
                    onChange={e => setOtherEventType(e.target.value)} 
                    placeholder="e.g., Baptism Service, Wedding, etc." 
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" 
                    required 
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Date
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Time
                  </label>
                  <div className="relative">
                    <ClockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" required />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Expected Attendance
                </label>
                <div className="relative">
                  <UsersIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="number" value={expected} onChange={e => setExpected(e.target.value)} placeholder="0" className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none text-lg font-semibold transition-all" required min="0" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <ShieldIcon className="w-4 h-4" />
                  Who Can Attend?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button type="button" onClick={() => setAttendeeRestriction('all')} className={`px-3 py-3 rounded-xl font-semibold transition-all text-sm ${attendeeRestriction === 'all' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                    Everyone
                  </button>
                  <button type="button" onClick={() => setAttendeeRestriction('baptized')} className={`px-3 py-3 rounded-xl font-semibold transition-all text-sm ${attendeeRestriction === 'baptized' ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                    Baptized
                  </button>
                  <button type="button" onClick={() => setAttendeeRestriction('committee')} className={`px-3 py-3 rounded-xl font-semibold transition-all text-sm ${attendeeRestriction === 'committee' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                    Committee
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {attendeeRestriction === 'all' && 'Open to all members and visitors'}
                  {attendeeRestriction === 'baptized' && 'Only baptized members can attend'}
                  {attendeeRestriction === 'committee' && 'Only committee members can attend'}
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Tracking Method
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['manual', 'automatic'] as const).map(method => <button key={method} type="button" onClick={() => setTrackingMethod(method)} className={`px-4 py-3 rounded-xl font-semibold transition-all capitalize ${trackingMethod === method ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      {method}
                    </button>)}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {trackingMethod === 'manual' ? 'Leader will manually record attendance' : 'System will track attendance automatically'}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5" />
                  Create Event
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}