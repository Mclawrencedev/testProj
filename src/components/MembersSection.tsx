import { useState } from 'react';
import { motion } from 'framer-motion';
import { UsersIcon, PlusIcon, SearchIcon, MailIcon, PhoneIcon, EyeIcon, EditIcon, TrashIcon, ShieldIcon, ShieldOffIcon, AlertCircleIcon } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { AddMemberModal } from './modals/AddMemberModal';
import { ViewMemberModal } from './modals/ViewMemberModal';
import { ChangeRoleModal } from './modals/ChangeRoleModal';
import { SuspendUserModal } from './modals/SuspendUserModal';
export function MembersSection() {
  const {
    members,
    deleteMember
  } = useData();
  const {
    user
  } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showChangeRoleModal, setShowChangeRoleModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);
  const [viewingMember, setViewingMember] = useState<any>(null);
  const [managingMember, setManagingMember] = useState<any>(null);
  const canChangeRoles = user?.role === 'admin';
  const canSuspend = user?.role === 'admin' || user?.role === 'secretary';
  const filteredMembers = members.filter(member => member.name.toLowerCase().includes(searchQuery.toLowerCase()) || member.email.toLowerCase().includes(searchQuery.toLowerCase()));
  const handleEdit = (member: any) => {
    setEditingMember(member);
    setShowAddModal(true);
  };
  const handleView = (member: any) => {
    setViewingMember(member);
    setShowViewModal(true);
  };
  const handleChangeRole = (member: any) => {
    setManagingMember(member);
    setShowChangeRoleModal(true);
  };
  const handleSuspend = (member: any) => {
    setManagingMember(member);
    setShowSuspendModal(true);
  };
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this member?')) {
      deleteMember(id);
    }
  };
  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setEditingMember(null);
  };
  const getRoleBadge = (role?: string) => {
    const roleColors: Record<string, string> = {
      admin: 'bg-gradient-to-r from-red-500 to-red-600 text-white',
      pastor: 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white',
      secretary: 'bg-gradient-to-r from-sky-500 to-blue-600 text-white',
      treasurer: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white',
      attendance: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white',
      member: 'bg-slate-200 text-slate-700'
    };
    return roleColors[role || 'member'] || roleColors.member;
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
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <UsersIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Members</h2>
            <p className="text-sm text-slate-600">
              {members.length} total members
            </p>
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

      {/* Search */}
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search members..." className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all bg-white" />
      </div>

      {/* Members List */}
      <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
        {filteredMembers.map(member => <motion.div key={member.id} variants={item} className={`bg-white border-2 rounded-2xl p-5 transition-all ${member.isSuspended ? 'border-red-200 bg-red-50/50' : 'border-slate-200 hover:shadow-lg hover:border-indigo-200'}`}>
          <div className="flex items-start gap-4 mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0 ${member.isSuspended ? 'bg-gradient-to-br from-red-400 to-red-500' : 'bg-gradient-to-br from-indigo-500 to-purple-500'}`}>
              {member.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-900 text-lg">
                {member.name}
              </h3>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${getRoleBadge(member.role)} shadow-sm capitalize`}>
                  {member.role || 'member'}
                </span>
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${member.status === 'Active' && !member.isSuspended ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                  {member.isSuspended ? 'Suspended' : member.status}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {member.isCommittee && (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200 shadow-sm">
                    Committee
                  </span>
                )}
                {member.isBaptized && (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-700 border border-blue-200 shadow-sm">
                    Baptized
                  </span>
                )}
                {member.isYouth && (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-pink-100 text-pink-700 border border-pink-200 shadow-sm">
                    Youth
                  </span>
                )}
              </div>
            </div>
          </div>

          {member.isSuspended && <div className="bg-red-100 border-2 border-red-200 rounded-xl p-3 mb-4 flex items-start gap-2">
            <AlertCircleIcon className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-red-900">
                Suspended: {member.suspensionReason}
              </p>
              <p className="text-xs text-red-700 mt-0.5">
                Date: {member.suspendedDate}
              </p>
            </div>
          </div>}

          <div className="space-y-2.5 text-sm mb-4">
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <MailIcon className="w-4 h-4 text-blue-600" />
              </div>
              <span className="font-medium truncate">{member.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <PhoneIcon className="w-4 h-4 text-indigo-600" />
              </div>
              <span className="font-medium">{member.phone}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 flex-wrap">
            <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => handleView(member)} className="flex-1 min-w-[100px] px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
              <EyeIcon className="w-4 h-4" />
              View
            </motion.button>

            {canChangeRoles && member.role !== 'admin' && <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => handleChangeRole(member)} className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-xl font-semibold hover:bg-indigo-200 transition-all flex items-center gap-2">
              <ShieldIcon className="w-4 h-4" />
              Role
            </motion.button>}

            {canSuspend && member.role !== 'admin' && <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => handleSuspend(member)} className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-2 ${member.isSuspended ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
              <ShieldOffIcon className="w-4 h-4" />
              {member.isSuspended ? 'Unsuspend' : 'Suspend'}
            </motion.button>}

            <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => handleEdit(member)} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all">
              <EditIcon className="w-4 h-4" />
            </motion.button>

            {member.role !== 'admin' && <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => handleDelete(member.id)} className="px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-all">
              <TrashIcon className="w-4 h-4" />
            </motion.button>}
          </div>
        </motion.div>)}
      </motion.div>
    </div>

    <AddMemberModal isOpen={showAddModal} onClose={handleCloseAddModal} editMember={editingMember} />
    <ViewMemberModal isOpen={showViewModal} onClose={() => {
      setShowViewModal(false);
      setViewingMember(null);
    }} member={viewingMember} />
    <ChangeRoleModal isOpen={showChangeRoleModal} onClose={() => {
      setShowChangeRoleModal(false);
      setManagingMember(null);
    }} member={managingMember} />
    <SuspendUserModal isOpen={showSuspendModal} onClose={() => {
      setShowSuspendModal(false);
      setManagingMember(null);
    }} member={managingMember} />
  </>;
}