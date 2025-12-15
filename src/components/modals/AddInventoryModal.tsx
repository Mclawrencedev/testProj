import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PackageIcon, CheckCircleIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
interface AddInventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const CATEGORIES = ['Supplies', 'Books', 'Equipment', 'Furniture', 'Other'];
const COLORS = ['from-blue-500 to-cyan-500', 'from-indigo-500 to-purple-500', 'from-emerald-500 to-teal-500', 'from-amber-500 to-orange-500', 'from-rose-500 to-pink-500'];
export function AddInventoryModal({
  isOpen,
  onClose
}: AddInventoryModalProps) {
  const {
    addInventoryItem
  } = useData();
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [minQuantity, setMinQuantity] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const colorIndex = Math.floor(Math.random() * COLORS.length);
    addInventoryItem({
      name,
      quantity: parseInt(quantity),
      minQuantity: parseInt(minQuantity),
      category,
      color: COLORS[colorIndex]
    });
    setName('');
    setQuantity('');
    setMinQuantity('');
    setCategory(CATEGORIES[0]);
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
      }} onClick={e => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                Add Inventory Item
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Item Name
                </label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Communion Cups" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Current Quantity
                  </label>
                  <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="0" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all" required min="0" />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Min Quantity
                  </label>
                  <input type="number" value={minQuantity} onChange={e => setMinQuantity(e.target.value)} placeholder="0" className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all" required min="0" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Category
                </label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none font-medium transition-all bg-white">
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>
                      {cat}
                    </option>)}
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  <PackageIcon className="w-5 h-5" />
                  Add Item
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
}