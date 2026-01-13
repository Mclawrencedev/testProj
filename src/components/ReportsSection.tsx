import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileTextIcon, TrendingUpIcon, UsersIcon, DollarSignIcon, CalendarIcon, ArrowUpIcon, EyeIcon } from 'lucide-react';
import { ViewReportModal } from './modals/ViewReportModal';
import { useData } from '../contexts/DataContext';

export function ReportsSection() {
  const {
    currency,
    offerings,
    members,
    attendanceEvents,
    formatAmount
  } = useData();
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<'financial' | 'attendance' | 'membership' | null>(null);

  // Calculate dynamic stats
  const totalMonthlyOfferings = offerings.reduce((sum, o) => sum + o.amount, 0);
  const totalAttendance = attendanceEvents.reduce((sum, a) => sum + (a.actual || 0), 0);
  const avgAttendance = attendanceEvents.length > 0 ? Math.round(totalAttendance / attendanceEvents.length) : 0;

  const stats = [{
    label: 'Total Members',
    value: members.length.toString(),
    change: '+12',
    icon: UsersIcon,
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50'
  }, {
    label: 'Monthly Offerings',
    value: formatAmount(totalMonthlyOfferings),
    change: '+8%',
    icon: DollarSignIcon,
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50'
  }, {
    label: 'Avg Attendance',
    value: avgAttendance.toString(),
    change: '+5%',
    icon: TrendingUpIcon,
    color: 'from-indigo-500 to-purple-500',
    bg: 'bg-indigo-50'
  }];
  const reports = [{
    id: 'financial',
    name: 'Monthly Financial Summary',
    date: 'December 2024',
    type: 'Financial',
    color: 'from-emerald-500 to-teal-500'
  }, {
    id: 'attendance',
    name: 'Attendance Report',
    date: 'Q4 2024',
    type: 'Attendance',
    color: 'from-blue-500 to-cyan-500'
  }, {
    id: 'membership',
    name: 'Membership Growth',
    date: 'Year 2024',
    type: 'Membership',
    color: 'from-indigo-500 to-purple-500'
  }];
  const handleViewReport = (reportId: string) => {
    setSelectedReport(reportId as any);
    setShowReportModal(true);
  };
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
      <motion.div variants={item} className="flex items-center gap-4 mb-2">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <FileTextIcon className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Reports</h2>
          <p className="text-sm text-slate-600">Analytics and insights</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4">
        {stats.map(stat => {
          const Icon = stat.icon;
          return <motion.div key={stat.label} variants={item} whileHover={{
            scale: 1.02
          }} className="bg-white border-2 border-slate-200 rounded-3xl p-6 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 mb-2">
                  {stat.label}
                </p>
                <p className="text-4xl font-bold text-slate-900 mb-2">
                  {stat.value}
                </p>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-1 px-2 py-1 bg-emerald-100 rounded-lg">
                    <ArrowUpIcon className="w-3 h-3 text-emerald-600" />
                    <span className="text-xs font-bold text-emerald-700">
                      {stat.change}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">
                    vs last month
                  </span>
                </div>
              </div>
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                {stat.label === 'Monthly Offerings' && currency === 'ZMW' ? (
                  <span className="text-3xl font-bold text-white font-sans">K</span>
                ) : (
                  <Icon className="w-8 h-8 text-white" />
                )}
              </div>
            </div>
          </motion.div>;
        })}
      </div>

      {/* Available Reports */}
      <motion.div variants={item} className="space-y-3">
        <h3 className="font-bold text-slate-900 text-lg">
          Available Reports
        </h3>
        {reports.map(report => <motion.div key={report.id} initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} whileHover={{
          x: 4
        }} className="bg-white border-2 border-slate-200 rounded-2xl p-5 hover:shadow-lg hover:border-indigo-200 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 text-lg mb-2">
                {report.name}
              </h4>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <CalendarIcon className="w-4 h-4" />
                  <span className="font-medium">{report.date}</span>
                </div>
                <span className={`px-3 py-1 bg-gradient-to-r ${report.color} text-white text-xs font-bold rounded-full`}>
                  {report.type}
                </span>
              </div>
            </div>
            <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => handleViewReport(report.id)} className={`px-5 py-3 bg-gradient-to-r ${report.color} text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2`}>
              <EyeIcon className="w-4 h-4" />
              View
            </motion.button>
          </div>
        </motion.div>)}
      </motion.div>
    </motion.div>

    <ViewReportModal isOpen={showReportModal} onClose={() => {
      setShowReportModal(false);
      setSelectedReport(null);
    }} reportType={selectedReport} />
  </>;
}