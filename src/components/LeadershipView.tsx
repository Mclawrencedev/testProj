import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MembersSection } from './MembersSection';
import { ReportsSection } from './ReportsSection';
import { AttendanceSection } from './AttendanceSection';
import { InventorySection } from './InventorySection';
import { OfferingsSection } from './OfferingsSection';
import { UsersIcon, FileTextIcon, ClipboardCheckIcon, PackageIcon, DollarSignIcon } from 'lucide-react';
export function LeadershipView() {
  const [activeSection, setActiveSection] = useState<'members' | 'reports' | 'attendance' | 'inventory' | 'offerings'>('members');
  const sections = [{
    id: 'members' as const,
    label: 'Members',
    icon: UsersIcon
  }, {
    id: 'reports' as const,
    label: 'Reports',
    icon: FileTextIcon
  }, {
    id: 'attendance' as const,
    label: 'Attend',
    icon: ClipboardCheckIcon
  }, {
    id: 'inventory' as const,
    label: 'Inventory',
    icon: PackageIcon
  }, {
    id: 'offerings' as const,
    label: 'Offerings',
    icon: DollarSignIcon
  }];
  return <div className="flex flex-col h-full bg-gradient-to-b from-white to-indigo-50/30">
      {/* Section Tabs */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-indigo-100 px-4 py-4 sticky top-0 z-20">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {sections.map(section => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return <motion.button key={section.id} whileTap={{
            scale: 0.95
          }} onClick={() => setActiveSection(section.id)} className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-all duration-300 ${isActive ? 'gradient-accent text-white shadow-lg shadow-indigo-500/30' : 'text-slate-600 hover:bg-indigo-50'}`}>
                <Icon className="w-4 h-4" />
                <span className="text-sm font-semibold">{section.label}</span>
                {isActive && <motion.div layoutId="activeIndicator" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" transition={{
              type: 'spring',
              bounce: 0.2,
              duration: 0.6
            }} />}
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
          {activeSection === 'members' && <MembersSection />}
          {activeSection === 'reports' && <ReportsSection />}
          {activeSection === 'attendance' && <AttendanceSection />}
          {activeSection === 'inventory' && <InventorySection />}
          {activeSection === 'offerings' && <OfferingsSection />}
        </motion.div>
      </div>
    </div>;
}