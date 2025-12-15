import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheckIcon, CalendarIcon, UsersIcon, CheckCircleIcon, TrendingUpIcon, PlusIcon, ClockIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { CreateEventModal } from './modals/CreateEventModal';
import { RecordAttendanceModal } from './modals/RecordAttendanceModal';
export function AttendanceSection() {
  const {
    attendanceEvents
  } = useData();
  const {
    user
  } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const canCreateEvents = user?.role === 'admin' || user?.role === 'secretary';
  const canRecordAttendance = user?.role === 'admin' || user?.role === 'pastor' || user?.role === 'secretary';
  const scheduledEvents = attendanceEvents.filter(e => e.status === 'scheduled');
  const completedEvents = attendanceEvents.filter(e => e.status === 'completed');
  const handleRecordAttendance = (event: any) => {
    setSelectedEvent(event);
    setShowRecordModal(true);
  };
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return <>
      <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <ClipboardCheckIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Attendance</h2>
              <p className="text-sm text-slate-600">
                Track event participation
              </p>
            </div>
          </div>
          {canCreateEvents && <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={() => setShowCreateModal(true)} className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all">
              <PlusIcon className="w-5 h-5" />
            </motion.button>}
        </div>

        {/* Scheduled Events */}
        {scheduledEvents.length > 0 && <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">
              Upcoming Events
            </h3>
            {scheduledEvents.map(event => <motion.div key={event.id} variants={item} whileHover={{
          y: -4
        }} className="bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-4 hover:shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-slate-900 text-lg">
                        {event.eventName}
                      </h4>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                        {event.eventType}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                      <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-4 h-4" />
                        <span className="font-medium">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ClockIcon className="w-4 h-4" />
                        <span className="font-medium">{event.time}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-blue-600 mb-2">
                    <UsersIcon className="w-5 h-5" />
                    <span className="text-sm font-bold">
                      Expected Attendance
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">
                    {event.expected}
                  </p>
                  <p className="text-xs text-slate-600 mt-2">
                    Tracking:{' '}
                    <span className="font-semibold capitalize">
                      {event.trackingMethod}
                    </span>
                  </p>
                </div>

                {canRecordAttendance && <motion.button whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={() => handleRecordAttendance(event)} className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                    <CheckCircleIcon className="w-5 h-5" />
                    Record Attendance
                  </motion.button>}
              </motion.div>)}
          </div>}

        {/* Completed Events */}
        {completedEvents.length > 0 && <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">
              Completed Events
            </h3>
            {completedEvents.map(event => {
          const attendanceRate = Math.round(event.actual! / event.expected * 100);
          return <motion.div key={event.id} variants={item} className="bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-bold text-slate-900 text-lg">
                          {event.eventName}
                        </h4>
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                          Completed
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span>{event.date}</span>
                        <span>•</span>
                        <span>{event.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-slate-600 mb-2">
                        <UsersIcon className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">
                          Expected
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-slate-900">
                        {event.expected}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-4 shadow-lg">
                      <div className="flex items-center gap-2 text-white/90 mb-2">
                        <CheckCircleIcon className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">
                          Actual
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-white">
                        {event.actual}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                        <TrendingUpIcon className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-bold text-slate-700">
                          Attendance Rate
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-blue-600">
                        {attendanceRate}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                      <motion.div initial={{
                  width: 0
                }} animate={{
                  width: `${attendanceRate}%`
                }} transition={{
                  duration: 1,
                  ease: 'easeOut'
                }} className="bg-gradient-to-r from-blue-500 to-cyan-600 h-3 rounded-full shadow-lg" />
                    </div>
                  </div>
                </motion.div>;
        })}
          </div>}
      </motion.div>

      <CreateEventModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
      <RecordAttendanceModal isOpen={showRecordModal} onClose={() => {
      setShowRecordModal(false);
      setSelectedEvent(null);
    }} event={selectedEvent} />
    </>;
}