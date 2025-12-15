import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GiveSection } from './GiveSection';
import { AnnouncementsSection } from './AnnouncementsSection';
import { MissionsSection } from './MissionsSection';
import { HeartHandshakeIcon, BellIcon, GlobeIcon } from 'lucide-react';
export function MemberView() {
  const [activeSection, setActiveSection] = useState<'give' | 'announcements' | 'missions'>('give');
  const sections = [{
    id: 'give' as const,
    label: 'Give',
    icon: HeartHandshakeIcon,
    gradient: 'from-amber-500 to-orange-500'
  }, {
    id: 'announcements' as const,
    label: 'Updates',
    icon: BellIcon,
    gradient: 'from-blue-500 to-cyan-500'
  }, {
    id: 'missions' as const,
    label: 'Missions',
    icon: GlobeIcon,
    gradient: 'from-indigo-500 to-purple-500'
  }];
  return <div className="flex flex-col h-full bg-gradient-to-b from-white to-blue-50/30">
      {/* Section Tabs */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 px-4 py-4 sticky top-0 z-20">
        <div className="flex gap-2">
          {sections.map(section => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return <motion.button key={section.id} whileTap={{
            scale: 0.95
          }} onClick={() => setActiveSection(section.id)} className={`relative flex-1 flex flex-col items-center gap-2 px-4 py-3 rounded-2xl transition-all duration-300 ${isActive ? 'text-white shadow-lg' : 'text-slate-600 hover:bg-blue-50'}`}>
                {isActive && <motion.div layoutId="activeTab" className={`absolute inset-0 bg-gradient-to-br ${section.gradient} rounded-2xl`} transition={{
              type: 'spring',
              bounce: 0.2,
              duration: 0.6
            }} />}
                <Icon className="w-5 h-5 relative z-10" />
                <span className="text-xs font-semibold relative z-10">
                  {section.label}
                </span>
              </motion.button>;
        })}
        </div>
      </div>

      {/* Section Content */}
      <div className="flex-1 overflow-auto">
        <motion.div key={activeSection} initial={{
        opacity: 0,
        y: 10
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.3
      }}>
          {activeSection === 'give' && <GiveSection />}
          {activeSection === 'announcements' && <AnnouncementsSection />}
          {activeSection === 'missions' && <MissionsSection />}
        </motion.div>
      </div>
    </div>;
}