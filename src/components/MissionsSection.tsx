import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { GlobeIcon, HeartIcon, UsersIcon, ArrowRightIcon } from 'lucide-react';
export function MissionsSection() {
  const missions = [{
    id: 1,
    name: 'Johnson Family - Thailand',
    location: 'Bangkok, Thailand',
    focus: 'Church Planting & Education',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=400&h=300&fit=crop',
    supporters: 45,
    gradient: 'from-blue-600 to-cyan-600'
  }, {
    id: 2,
    name: 'Martinez Family - Peru',
    location: 'Lima, Peru',
    focus: 'Medical Missions',
    image: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=400&h=300&fit=crop',
    supporters: 38,
    gradient: 'from-indigo-600 to-purple-600'
  }, {
    id: 3,
    name: 'Local Food Bank Partnership',
    location: 'Our Community',
    focus: 'Hunger Relief',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop',
    supporters: 62,
    gradient: 'from-emerald-600 to-teal-600'
  }];
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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
  return <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-5">
      <motion.div variants={item} className="flex items-center gap-4 mb-2">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <GlobeIcon className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Missions</h2>
          <p className="text-sm text-slate-600">
            Making a global impact together
          </p>
        </div>
      </motion.div>

      <div className="space-y-5">
        {missions.map(mission => <motion.div key={mission.id} variants={item} whileHover={{
        y: -6
      }} className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
            <div className="relative h-48 overflow-hidden">
              <img src={mission.image} alt={mission.name} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-t ${mission.gradient} opacity-40`} />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 text-white">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <GlobeIcon className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-sm">
                    {mission.location}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-bold text-slate-900 text-xl">
                {mission.name}
              </h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 rounded-xl">
                  <HeartIcon className="w-4 h-4 text-indigo-600" />
                  <span className="text-sm font-semibold text-indigo-900">
                    {mission.focus}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <UsersIcon className="w-4 h-4" />
                <span className="font-medium">
                  {mission.supporters} supporters
                </span>
              </div>
              <motion.button whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} className={`w-full bg-gradient-to-r ${mission.gradient} text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2`}>
                Support This Mission
                <ArrowRightIcon className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>)}
      </div>
    </motion.div>;
}