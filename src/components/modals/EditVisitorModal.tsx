import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircleIcon, TrashIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { EventVisitor } from '../../contexts/DataContext';

interface EditVisitorModalProps {
  isOpen: boolean;
  onClose: () => void;
  visitor: EventVisitor | null;
}

export function EditVisitorModal({
  isOpen,
  onClose,
  visitor
}: EditVisitorModalProps) {
  const {
    updateEventVisitor,
    deleteEventVisitor
  } = useData();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (visitor) {
      setName(visitor.name);
      setEmail(visitor.email || '');
      setPhone(visitor.phone || '');
      setNotes(visitor.notes || '');
    }
  }, [visitor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitor || !name.trim()) return;

    updateEventVisitor(visitor.id, {
      name: name.trim(),
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      notes: notes.trim() || undefined
    });

    onClose();
  };

  const handleDelete = () => {
    if (visitor && window.confirm('Are you sure you want to delete this visitor record?')) {
      deleteEventVisitor(visitor.id);
      onClose();
    }
  };

  return <AnimatePresence>
    {isOpen && visitor && <motion.div 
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
        onClick={e => e.stopPropagation()} 
        className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-slate-900">
            Edit Visitor
          </h3>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <p className="text-sm font-semibold text-blue-900">Event: {visitor.eventName}</p>
          <p className="text-xs text-blue-700 mt-1">Captured: {visitor.captureDate} at {visitor.captureTime}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              placeholder="e.g., James Banda" 
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" 
              required 
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="e.g., james@example.com" 
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" 
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Phone Number
            </label>
            <input 
              type="tel" 
              value={phone} 
              onChange={e => setPhone(e.target.value)} 
              placeholder="e.g., +260 765 123456" 
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all" 
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Notes
            </label>
            <textarea 
              value={notes} 
              onChange={e => setNotes(e.target.value)} 
              placeholder="e.g., First time visitor, referred by..." 
              rows={3} 
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none font-medium transition-all resize-none" 
            />
          </div>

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
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <CheckCircleIcon className="w-5 h-5" />
              Save
            </button>
          </div>

          <motion.button 
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDelete} 
            className="w-full px-6 py-3 bg-red-50 text-red-600 border-2 border-red-200 rounded-2xl font-semibold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
          >
            <TrashIcon className="w-5 h-5" />
            Delete Visitor
          </motion.button>
        </form>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}
