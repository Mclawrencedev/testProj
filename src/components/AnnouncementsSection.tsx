import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { BellIcon, CalendarIcon, MapPinIcon, SparklesIcon, PlusIcon, EditIcon, TrashIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { AddAnnouncementModal } from './modals/AddAnnouncementModal';
export function AnnouncementsSection() {
  const {
    announcements,
    deleteAnnouncement
  } = useData();
  const {
    user
  } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<any>(null);
  const canManageAnnouncements = user?.role === 'admin' || user?.role === 'secretary';
  const handleEdit = (announcement: any) => {
    setEditingAnnouncement(announcement);
    setShowAddModal(true);
  };
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      deleteAnnouncement(id);
    }
  };
  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditingAnnouncement(null);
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
      <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-5">
        <motion.div variants={item} className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <BellIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Announcements
              </h2>
              <p className="text-sm text-slate-600">
                Stay connected with our community
              </p>
            </div>
          </div>
          {canManageAnnouncements && <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={() => setShowAddModal(true)} className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all">
              <PlusIcon className="w-5 h-5" />
            </motion.button>}
        </motion.div>

        <div className="space-y-4">
          {announcements.map(announcement => <motion.div key={announcement.id} variants={item} whileHover={{
          y: -4
        }} className={`relative overflow-hidden bg-white border-2 rounded-3xl p-6 space-y-4 transition-all shadow-lg hover:shadow-xl ${announcement.priority === 'high' ? 'border-blue-200' : 'border-slate-200'}`}>
              {announcement.priority === 'high' && <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 rounded-full blur-2xl" />}

              <div className="relative z-10">
                {announcement.priority === 'high' && <div className="flex items-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r ${announcement.color} text-white text-xs font-bold rounded-full shadow-lg`}>
                      <SparklesIcon className="w-3 h-3" />
                      Featured
                    </span>
                  </div>}
                <h3 className="font-bold text-slate-900 text-xl mb-3">
                  {announcement.title}
                </h3>
                <div className="space-y-2.5 text-sm text-slate-600 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                      <CalendarIcon className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="font-medium">{announcement.date}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                      <MapPinIcon className="w-4 h-4 text-indigo-600" />
                    </div>
                    <span className="font-medium">{announcement.location}</span>
                  </div>
                </div>
                <p className="text-slate-700 leading-relaxed mb-4">
                  {announcement.description}
                </p>

                {/* Audience Badge */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span className="text-xs font-semibold text-slate-600">For:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                    announcement.audience === 'public' ? 'bg-green-100 text-green-700' :
                    announcement.audience === 'baptized' ? 'bg-blue-100 text-blue-700' :
                    announcement.audience === 'youths' ? 'bg-purple-100 text-purple-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {announcement.audience || 'Public'}
                  </span>
                </div>

                {/* Action Buttons for Admin/Secretary */}
                {canManageAnnouncements && <div className="flex gap-2 pt-2">
                    <motion.button whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} onClick={() => handleEdit(announcement)} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-semibold hover:bg-blue-200 transition-all flex items-center gap-2">
                      <EditIcon className="w-4 h-4" />
                      Edit
                    </motion.button>
                    <motion.button whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} onClick={() => handleDelete(announcement.id)} className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-all flex items-center gap-2">
                      <TrashIcon className="w-4 h-4" />
                      Delete
                    </motion.button>
                  </div>}
              </div>
            </motion.div>)}
        </div>
      </motion.div>

      <AddAnnouncementModal isOpen={showAddModal} onClose={handleCloseModal} editAnnouncement={editingAnnouncement} />
    </>;
}