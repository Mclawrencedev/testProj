import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BellIcon, CheckCircleIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';

interface AddAnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
  editAnnouncement?: any;
}

const COLORS = ['from-blue-500 to-cyan-500', 'from-indigo-500 to-purple-500', 'from-emerald-500 to-teal-500', 'from-amber-500 to-orange-500'];

export function AddAnnouncementModal({
  isOpen,
  onClose,
  editAnnouncement
}: AddAnnouncementModalProps) {
  const {
    addAnnouncement,
    updateAnnouncement
  } = useData();
  const {
    user
  } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState<'high' | 'normal'>('normal');
  const [audience, setAudience] = useState<'public' | 'baptized' | 'youths' | 'committee'>('public');

  useEffect(() => {
    if (editAnnouncement) {
      setTitle(editAnnouncement.title);
      setDescription(editAnnouncement.description);
      setDate(editAnnouncement.date);
      setLocation(editAnnouncement.location);
      setPriority(editAnnouncement.priority);
      setAudience(editAnnouncement.audience || 'public');
    } else {
      setTitle('');
      setDescription('');
      setDate('');
      setLocation('');
      setPriority('normal');
      setAudience('public');
    }
  }, [editAnnouncement, isOpen]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (editAnnouncement) {
      updateAnnouncement(editAnnouncement.id, {
        title,
        description,
        date,
        location,
        priority,
        audience
      });
    } else {
      const colorIndex = Math.floor(Math.random() * COLORS.length);
      addAnnouncement({
        title,
        description,
        date,
        location,
        priority,
        audience,
        color: COLORS[colorIndex],
        createdBy: user.email
      });
    }
    setTitle('');
    setDescription('');
    setDate('');
    setLocation('');
    setPriority('normal');
    setAudience('public');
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
                {editAnnouncement ? 'Edit Announcement' : 'Add Announcement'}
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Title
                </label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Sunday Service" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" required />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Description
                </label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Event details..." rows={3} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all resize-none" required />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Date & Time
                </label>
                <input type="text" value={date} onChange={e => setDate(e.target.value)} placeholder="e.g., This Sunday, 10:00 AM" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" required />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Location
                </label>
                <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g., Main Sanctuary" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" required />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Priority
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['normal', 'high'] as const).map(p => <button key={p} type="button" onClick={() => setPriority(p)} className={`px-4 py-3 rounded-xl font-semibold transition-all capitalize ${priority === p ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      {p}
                    </button>)}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Audience Restriction
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['public', 'baptized', 'youths', 'committee'] as const).map(aud => <button key={aud} type="button" onClick={() => setAudience(aud)} className={`px-3 py-2 rounded-xl font-semibold transition-all text-xs capitalize ${audience === aud ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                      {aud}
                    </button>)}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5" />
                  {editAnnouncement ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}