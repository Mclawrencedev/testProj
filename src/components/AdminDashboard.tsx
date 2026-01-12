import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { LogOutIcon, ShieldCheckIcon } from 'lucide-react';
import { GiveSection } from './GiveSection';
import { AnnouncementsSection } from './AnnouncementsSection';
import { ProjectsSection } from './ProjectsSection';
import { MembersSection } from './MembersSection';
import { ReportsSection } from './ReportsSection';
import { AttendanceSection } from './AttendanceSection';
import { InventorySection } from './InventorySection';
import { OfferingsSection } from './OfferingsSection';
import { EventVisitorsSection } from './EventVisitorsSection';
import { CurrencySelector } from './CurrencySelector';
export function AdminDashboard() {
  const {
    user,
    logout
  } = useAuth();
  const [activeSection, setActiveSection] = useState('reports');
  const sections = [{
    id: 'reports',
    label: 'Reports'
  }, {
    id: 'members',
    label: 'Members'
  }, {
    id: 'offerings',
    label: 'Offerings'
  }, {
    id: 'attendance',
    label: 'Attendance'
  }, {
    id: 'inventory',
    label: 'Inventory'
  }, {
    id: 'announcements',
    label: 'Announcements'
  }, {
    id: 'projects',
    label: 'Projects'
  }, {
    id: 'visitors',
    label: 'Visitors'
  }, {
    id: 'give',
    label: 'Give'
  }];
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-50">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <motion.header initial={{
        y: -20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} className="gradient-primary text-white px-6 py-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <ShieldCheckIcon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Church Connect</h1>
                <p className="text-blue-100 text-sm">{user?.name}</p>
              </div>
            </div>
            <motion.button whileTap={{
            scale: 0.95
          }} onClick={logout} className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors">
              <LogOutIcon className="w-5 h-5" />
            </motion.button>
          </div>
          <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full inline-flex items-center gap-2">
            <ShieldCheckIcon className="w-4 h-4" />
            <span className="text-xs font-bold">
              Senior Pastor (Full Access)
            </span>
          </div>
        </motion.header>

        {/* Section Tabs */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 px-4 py-3 overflow-x-auto">
          <div className="flex gap-2">
            {sections.map(section => <button key={section.id} onClick={() => setActiveSection(section.id)} className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm font-semibold transition-all ${activeSection === section.id ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-blue-50'}`}>
                {section.label}
              </button>)}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {activeSection === 'reports' && <ReportsSection />}
          {activeSection === 'members' && <MembersSection />}
          {activeSection === 'offerings' && <OfferingsSection />}
          {activeSection === 'attendance' && <AttendanceSection />}
          {activeSection === 'inventory' && <InventorySection />}
          {activeSection === 'announcements' && <AnnouncementsSection />}
          {activeSection === 'projects' && <ProjectsSection />}
          {activeSection === 'visitors' && <EventVisitorsSection />}
          {activeSection === 'give' && <GiveSection />}
        </div>

        {/* Currency Selector */}
        <div className="bg-white border-t border-slate-200 p-4">
          <CurrencySelector />
        </div>
      </div>
    </div>;
}