import { useState } from 'react';
import { motion } from 'framer-motion';
import { UsersIcon, UserPlusIcon, MailIcon, PhoneIcon, CalendarIcon, ClockIcon, EditIcon, UserCheckIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { EventVisitor } from '../contexts/DataContext';
import { CaptureVisitorModal } from './modals/CaptureVisitorModal';
import { EditVisitorModal } from './modals/EditVisitorModal';

import { AddMemberModal } from './modals/AddMemberModal';

export function EventVisitorsSection() {
  const {
    eventVisitors,
    attendanceEvents,
    members
  } = useData();
  const {
    user
  } = useAuth();

  const [showCaptureModal, setShowCaptureModal] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>('');
  const [selectedEventName, setSelectedEventName] = useState<string>('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState<EventVisitor | null>(null);

  // State for upgrading visitor functionality
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradingVisitor, setUpgradingVisitor] = useState<EventVisitor | null>(null);

  const canCaptureVisitors = user?.role === 'admin' || user?.role === 'secretary';

  // Helper function to check if visitor is now a member
  const isVisitorNowMember = (visitor: EventVisitor) => {
    return members.some(member =>
      member.email.toLowerCase() === visitor.email?.toLowerCase() ||
      member.phone === visitor.phone
    );
  };

  // Get public events (where visitors can attend)
  const publicEvents = attendanceEvents.filter(e => e.eventType === 'Service' || e.eventType === 'Special Event');

  const handleCaptureClick = (eventId: string, eventName: string) => {
    setSelectedEventId(eventId);
    setSelectedEventName(eventName);
    setShowCaptureModal(true);
  };

  const handleCloseModal = () => {
    setShowCaptureModal(false);
    setSelectedEventId('');
    setSelectedEventName('');
  };

  const handleEditClick = (visitor: EventVisitor) => {
    setSelectedVisitor(visitor);
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setSelectedVisitor(null);
  };

  const handleUpgradeClick = (visitor: EventVisitor) => {
    setUpgradingVisitor(visitor);
    setShowUpgradeModal(true);
  };

  const handleCloseUpgradeModal = () => {
    setShowUpgradeModal(false);
    setUpgradingVisitor(null);
  };
  // ... existing container/item variants ...
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };
  // ... render ... 
  // Inside map, add button:
  /* 
                       {canCaptureVisitors && (
                        <div className="flex gap-2">
                           <motion.button
                              // ... existing edit button
                            >
                              <EditIcon className="w-4 h-4" />
                            </motion.button>
                            
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleUpgradeClick(visitor)}
                              title="Upgrade to Member"
                              className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                            >
                              <UserCheckIcon className="w-4 h-4" />
                            </motion.button>
                        </div>
                       )}
  */

  // Add Modal at bottom:
  /* 
      <AddMemberModal 
        isOpen={showUpgradeModal}
        onClose={handleCloseUpgradeModal}
        initialData={upgradingVisitor ? {
          name: upgradingVisitor.name,
          email: upgradingVisitor.email,
          phone: upgradingVisitor.phone
        } : undefined}
      />
  */

  return <>
    <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-6 overflow-x-hidden">
      <motion.div variants={item} className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 flex-shrink-0">
            <UsersIcon className="w-7 h-7 text-white" />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-slate-900 truncate">
              Event Visitors
            </h2>
            <p className="text-sm text-slate-600 truncate">
              Track and manage public event visitors
            </p>
          </div>
        </div>
      </motion.div>

      {/* Events with Visitor Capture */}
      {canCaptureVisitors && publicEvents.length > 0 && (
        <motion.div variants={item} className="space-y-3">
          <h3 className="font-bold text-slate-900 text-lg">Capture Visitors</h3>
          <div className="grid grid-cols-1 gap-3">
            {publicEvents.map(event => (
              <motion.button
                key={event.id}
                whileHover={{ y: -2 }}
                onClick={() => handleCaptureClick(event.id, event.eventName)}
                className="text-left bg-white border-2 border-emerald-200 rounded-2xl p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 truncate">{event.eventName}</h4>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-600">
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <CalendarIcon className="w-4 h-4" />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <ClockIcon className="w-4 h-4" />
                        {event.time}
                      </span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-3 rounded-2xl shadow-lg flex-shrink-0"
                  >
                    <UserPlusIcon className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Visitors List */}
      <motion.div variants={item} className="space-y-4">
        <h3 className="font-bold text-slate-900 text-lg">
          Captured Visitors ({eventVisitors.length})
        </h3>
        {eventVisitors.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <UsersIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No visitors captured yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {eventVisitors.map((visitor, index) => {
              const isMember = isVisitorNowMember(visitor);
              return (
                <motion.div
                  key={visitor.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white border-2 border-slate-200 rounded-2xl p-5 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-3 gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-lg truncate">{visitor.name}</h4>
                        {isMember && (
                          <span className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold rounded-full flex items-center gap-1 flex-shrink-0">
                            <UserCheckIcon className="w-3 h-3" />
                            Member
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 truncate">Event: {visitor.eventName}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <div className="text-right text-xs text-slate-500 whitespace-nowrap">
                        <p className="font-medium">{visitor.captureDate}</p>
                        <p>{visitor.captureTime}</p>
                      </div>
                      {canCaptureVisitors && (
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleEditClick(visitor)}
                            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            <EditIcon className="w-4 h-4" />
                          </motion.button>
                          {!isMember && (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleUpgradeClick(visitor)}
                              title="Upgrade to Member"
                              className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                            >
                              <UserCheckIcon className="w-4 h-4" />
                            </motion.button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {visitor.email && (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <MailIcon className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{visitor.email}</span>
                      </div>
                    )}
                    {visitor.phone && (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <PhoneIcon className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{visitor.phone}</span>
                      </div>
                    )}
                  </div>

                  {visitor.notes && (
                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <p className="text-sm text-slate-600 line-clamp-2"><span className="font-semibold">Notes:</span> {visitor.notes}</p>
                    </div>
                  )}

                  <div className="mt-3 text-xs text-slate-500 truncate">
                    <p>Captured by: {visitor.capturedBy}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </motion.div>

    <CaptureVisitorModal
      isOpen={showCaptureModal}
      onClose={handleCloseModal}
      eventId={selectedEventId}
      eventName={selectedEventName}
    />

    <EditVisitorModal
      isOpen={showEditModal}
      onClose={handleCloseEditModal}
      visitor={selectedVisitor}
    />
    <AddMemberModal
      isOpen={showUpgradeModal}
      onClose={handleCloseUpgradeModal}
      initialData={upgradingVisitor ? {
        name: upgradingVisitor.name,
        email: upgradingVisitor.email,
        phone: upgradingVisitor.phone
      } : undefined}
    />
  </>;
}
