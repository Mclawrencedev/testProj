import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { DollarSignIcon, CalendarIcon, TrendingUpIcon, PlusIcon, SparklesIcon, EyeIcon, UserIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { AddOfferingModal } from './modals/AddOfferingModal';
export function OfferingsSection() {
  const {
    offerings
  } = useData();
  const {
    user
  } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<'today' | 'history'>('today');
  const isTreasurer = user?.role === 'admin' || user?.role === 'treasurer';
  // Filter offerings by date
  const todayOfferings = offerings.filter(o => o.date === selectedDate);
  const totalToday = todayOfferings.reduce((sum, offering) => sum + offering.amount, 0);
  // Group offerings by type for history view
  const offeringsByType = offerings.reduce((acc, offering) => {
    if (!acc[offering.type]) acc[offering.type] = [];
    acc[offering.type].push(offering);
    return acc;
  }, {} as Record<string, typeof offerings>);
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
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <DollarSignIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Offerings</h2>
              <p className="text-sm text-slate-600">Record and track giving</p>
            </div>
          </div>
          <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={() => setShowAddModal(true)} className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white p-4 rounded-2xl shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all">
            <PlusIcon className="w-5 h-5" />
          </motion.button>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <button onClick={() => setViewMode('today')} className={`flex-1 px-4 py-2 rounded-xl font-semibold transition-all ${viewMode === 'today' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
            Today
          </button>
          <button onClick={() => setViewMode('history')} className={`flex-1 px-4 py-2 rounded-xl font-semibold transition-all ${viewMode === 'history' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
            History
          </button>
        </div>

        {viewMode === 'today' ? <>
            {/* Date Selector */}
            <motion.div variants={item} className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Select Date
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all bg-white font-medium" />
              </div>
            </motion.div>

            {/* Total Summary */}
            <motion.div variants={item} whileHover={{
          scale: 1.02
        }} className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-8 text-white shadow-2xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <SparklesIcon className="w-5 h-5" />
                  <span className="text-sm font-bold opacity-90 uppercase tracking-wide">
                    Total for {selectedDate}
                  </span>
                </div>
                <p className="text-5xl font-bold mb-3">
                  ${totalToday.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  <TrendingUpIcon className="w-4 h-4" />
                  <p className="text-sm font-semibold opacity-90">
                    {todayOfferings.length} offerings recorded
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Offerings List */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-lg">
                Offerings for {selectedDate}
              </h3>
              {todayOfferings.length === 0 ? <div className="text-center py-12 text-slate-500">
                  <DollarSignIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No offerings recorded for this date</p>
                </div> : todayOfferings.map(offering => <motion.div key={offering.id} variants={item} whileHover={{
            x: 4
          }} className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-emerald-200 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 text-lg mb-1">
                          {offering.type}
                        </h4>
                        {isTreasurer && <div className="flex items-center gap-2 text-sm text-slate-600 mt-2">
                            <UserIcon className="w-4 h-4" />
                            <span className="font-medium">
                              {offering.userName}
                            </span>
                          </div>}
                      </div>
                      <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ${offering.amount.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-bold rounded-xl shadow-lg`}>
                        {offering.method}
                      </span>
                    </div>
                  </motion.div>)}
            </div>
          </> /* History View */ : <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">
              All Offerings History
            </h3>
            {Object.entries(offeringsByType).map(([type, typeOfferings]) => {
          const typeTotal = typeOfferings.reduce((sum, o) => sum + o.amount, 0);
          return <motion.div key={type} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} className="bg-white border-2 border-slate-200 rounded-2xl p-6 space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-slate-900 text-lg">{type}</h4>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">
                        ${typeTotal.toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-600">
                        {typeOfferings.length} offerings
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {typeOfferings.slice(0, 5).map(offering => <div key={offering.id} className="bg-slate-50 rounded-xl p-3 flex items-center justify-between">
                        <div>
                          {isTreasurer && <p className="font-semibold text-slate-900 text-sm">
                              {offering.userName}
                            </p>}
                          <p className="text-xs text-slate-600">
                            {offering.date} • {offering.method}
                          </p>
                        </div>
                        <p className="font-bold text-emerald-600">
                          ${offering.amount.toLocaleString()}
                        </p>
                      </div>)}
                  </div>
                </motion.div>;
        })}
          </div>}
      </motion.div>

      <AddOfferingModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </>;
}