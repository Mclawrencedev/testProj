import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { LogOutIcon, BookOpenIcon } from 'lucide-react';
import { MembersSection } from './MembersSection';
import { AnnouncementsSection } from './AnnouncementsSection';
import { ProjectsSection } from './ProjectsSection';
import { AttendanceSection } from './AttendanceSection';
import { OfferingsSection } from './OfferingsSection';
import { CurrencySelector } from './CurrencySelector';

export function PastorDashboard() {
  const {
    user,
    logout
  } = useAuth();
  const [activeSection, setActiveSection] = useState('members');
  const sections = [{
    id: 'members',
    label: 'Members'
  }, {
    id: 'announcements',
    label: 'Announcements'
  }, {
    id: 'projects',
    label: 'Projects'
  }, {
    id: 'attendance',
    label: 'Attendance'
  }, {
    id: 'offerings',
    label: 'Offerings'
  }];
  return <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col">
      <motion.header initial={{
        y: -20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-6 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <BookOpenIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Church Connect</h1>
              <p className="text-indigo-100 text-sm">{user?.name}</p>
            </div>
          </div>
          <motion.button whileTap={{
            scale: 0.95
          }} onClick={logout} className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors">
            <LogOutIcon className="w-5 h-5" />
          </motion.button>
        </div>
        <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full inline-flex items-center gap-2">
          <BookOpenIcon className="w-4 h-4" />
          <span className="text-xs font-bold">Junior Pastor</span>
        </div>
      </motion.header>

      <div className="bg-white/80 backdrop-blur-sm border-b border-indigo-100 px-4 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {sections.map(section => <button key={section.id} onClick={() => setActiveSection(section.id)} className={`flex-1 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${activeSection === section.id ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' : 'text-slate-600 hover:bg-indigo-50'}`}>
            {section.label}
          </button>)}
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {activeSection === 'members' && <MembersSection />}
        {activeSection === 'announcements' && <AnnouncementsSection />}
        {activeSection === 'projects' && <ProjectsSection />}
        {activeSection === 'attendance' && <AttendanceSection />}
        {activeSection === 'offerings' && <OfferingsSection />}
      </div>

      {/* Currency Selector */}
      <div className="bg-white border-t border-slate-200 p-4">
        <CurrencySelector />
      </div>
    </div>
  </div>;
}