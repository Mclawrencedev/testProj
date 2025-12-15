import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { PackageIcon, PlusIcon, MinusIcon, AlertCircleIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { AddInventoryModal } from './modals/AddInventoryModal';
export function InventorySection() {
  const {
    inventory,
    updateInventoryQuantity
  } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const lowStockCount = inventory.filter(item => item.quantity < item.minQuantity).length;
  const handleAdjustQuantity = (itemId: string, change: number) => {
    const reason = change > 0 ? 'Stock added' : 'Stock removed';
    updateInventoryQuantity(itemId, change, reason);
  };
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      x: -20
    },
    show: {
      opacity: 1,
      x: 0
    }
  };
  return <>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <PackageIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Inventory</h2>
              <p className="text-sm text-slate-600">Manage church supplies</p>
            </div>
          </div>
          <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={() => setShowAddModal(true)} className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white p-4 rounded-2xl shadow-lg shadow-indigo-500/30 hover:shadow-xl transition-all">
            <PlusIcon className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Low Stock Alert */}
        {lowStockCount > 0 && <motion.div initial={{
        opacity: 0,
        y: -10
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircleIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-amber-900 text-lg">
                Low Stock Alert
              </h3>
              <p className="text-sm text-amber-700 mt-1 font-medium">
                {lowStockCount} items below minimum quantity
              </p>
            </div>
          </motion.div>}

        {/* Inventory List */}
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
          {inventory.map(item => {
          const isLowStock = item.quantity < item.minQuantity;
          const stockPercentage = item.quantity / item.minQuantity * 100;
          return <motion.div key={item.id} variants={item} className={`bg-white border-2 rounded-3xl p-6 space-y-4 transition-all ${isLowStock ? 'border-amber-200 shadow-lg shadow-amber-500/10' : 'border-slate-200 hover:shadow-lg'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-lg mb-2">
                      {item.name}
                    </h3>
                    <span className={`inline-block px-3 py-1.5 bg-gradient-to-r ${item.color} text-white text-xs font-bold rounded-full`}>
                      {item.category}
                    </span>
                  </div>
                  {isLowStock && <span className="px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                      <AlertCircleIcon className="w-3 h-3" />
                      Low Stock
                    </span>}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-600 mb-1">
                      Current Stock
                    </p>
                    <p className="text-4xl font-bold text-slate-900">
                      {item.quantity}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      Minimum: {item.minQuantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button whileHover={{
                  scale: 1.1
                }} whileTap={{
                  scale: 0.9
                }} onClick={() => handleAdjustQuantity(item.id, -1)} disabled={item.quantity === 0} className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                      <MinusIcon className="w-5 h-5 text-slate-600" />
                    </motion.button>
                    <motion.button whileHover={{
                  scale: 1.1
                }} whileTap={{
                  scale: 0.9
                }} onClick={() => handleAdjustQuantity(item.id, 1)} className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all`}>
                      <PlusIcon className="w-5 h-5 text-white" />
                    </motion.button>
                  </div>
                </div>

                {/* Stock Level Bar */}
                <div className="bg-slate-100 rounded-full h-2 overflow-hidden">
                  <motion.div initial={{
                width: 0
              }} animate={{
                width: `${Math.min(stockPercentage, 100)}%`
              }} transition={{
                duration: 1,
                ease: 'easeOut'
              }} className={`h-2 rounded-full ${isLowStock ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`} />
                </div>
              </motion.div>;
        })}
        </motion.div>
      </div>

      <AddInventoryModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </>;
}