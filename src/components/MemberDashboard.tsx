import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { LogOutIcon, UserIcon, HeartIcon, BellIcon, FolderIcon, HistoryIcon, UsersIcon } from 'lucide-react';
import { GiveSection } from './GiveSection';
import { AnnouncementsSection } from './AnnouncementsSection';
import { ProjectsSection } from './ProjectsSection';
import { ContributionHistorySection } from './ContributionHistorySection';
import { EventVisitorsSection } from './EventVisitorsSection';
import { CurrencySelector } from './CurrencySelector';
export function MemberDashboard() {
  const {
    user,
    logout
  } = useAuth();
  const [activeSection, setActiveSection] = useState('give');
  const sections = [{
    id: 'give',
    label: 'Give',
    icon: HeartIcon
  }, {
    id: 'announcements',
    label: 'Updates',
    icon: BellIcon
  }, {
    id: 'projects',
    label: 'Projects',
    icon: FolderIcon
  }, {
    id: 'visitors',
    label: 'Visitors',
    icon: UsersIcon
  }, {
    id: 'history',
    label: 'My History',
    icon: HistoryIcon
  }];
  return <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col">
        {/* Header */}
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
                <UserIcon className="w-6 h-6" />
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
            <UserIcon className="w-4 h-4" />
            <span className="text-xs font-bold">Church Member</span>
          </div>
        </motion.header>

        {/* Section Tabs */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 px-4 py-3 overflow-x-auto">
          <div className="flex gap-2">
            {sections.map(section => {
            const Icon = section.icon;
            return <button key={section.id} onClick={() => setActiveSection(section.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap text-sm font-semibold transition-all ${activeSection === section.id ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'text-slate-600 hover:bg-emerald-50'}`}>
                  <Icon className="w-4 h-4" />
                  {section.label}
                </button>;
          })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {activeSection === 'give' && <GiveSection />}
          {activeSection === 'announcements' && <AnnouncementsSection />}
          {activeSection === 'projects' && <ProjectsSection />}
          {activeSection === 'visitors' && <EventVisitorsSection />}
          {activeSection === 'history' && <ContributionHistorySection />}
        </div>

        {/* Currency Selector */}
        <div className="bg-white border-t border-slate-200 p-4">
          <CurrencySelector />
        </div>
      </div>
    </div>;
}