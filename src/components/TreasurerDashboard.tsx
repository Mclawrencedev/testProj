import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { LogOutIcon, DollarSignIcon } from 'lucide-react';
import { OfferingsSection } from './OfferingsSection';
import { ReportsSection } from './ReportsSection';
import { InventorySection } from './InventorySection';
import { CurrencySelector } from './CurrencySelector';
export function TreasurerDashboard() {
  const {
    user,
    logout
  } = useAuth();
  const [activeSection, setActiveSection] = useState('offerings');
  const sections = [{
    id: 'offerings',
    label: 'Offerings'
  }, {
    id: 'reports',
    label: 'Reports'
  }, {
    id: 'inventory',
    label: 'Inventory'
  }];
  return <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col">
        <motion.header initial={{
        y: -20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <DollarSignIcon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Church Connect</h1>
                <p className="text-emerald-100 text-sm">{user?.name}</p>
              </div>
            </div>
            <motion.button whileTap={{
            scale: 0.95
          }} onClick={logout} className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors">
              <LogOutIcon className="w-5 h-5" />
            </motion.button>
          </div>
          <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full inline-flex items-center gap-2">
            <DollarSignIcon className="w-4 h-4" />
            <span className="text-xs font-bold">Treasurer</span>
          </div>
        </motion.header>

        <div className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 px-4 py-3">
          <div className="flex gap-2">
            {sections.map(section => <button key={section.id} onClick={() => setActiveSection(section.id)} className={`flex-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeSection === section.id ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'text-slate-600 hover:bg-emerald-50'}`}>
                {section.label}
              </button>)}
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {activeSection === 'offerings' && <OfferingsSection />}
          {activeSection === 'reports' && <ReportsSection />}
          {activeSection === 'inventory' && <InventorySection />}
        </div>

        {/* Currency Selector */}
        <div className="bg-white border-t border-slate-200 p-4">
          <CurrencySelector />
        </div>
      </div>
    </div>;
}