import { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderIcon, HeartIcon, UsersIcon, ArrowRightIcon, PlusIcon, Edit3Icon, Trash2Icon, HistoryIcon } from 'lucide-react';
import { DonateToProjectModal } from './modals/DonateToProjectModal';
import { AddEditProjectModal } from './modals/AddEditProjectModal';
import { DonationHistoryModal } from './modals/DonationHistoryModal';
import { useData, Project } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

interface ProjectsSectionProps {
  isGuestMode?: boolean;
}

export function ProjectsSection({
  isGuestMode = false
}: ProjectsSectionProps) {
  const { currency, projects, addProject, updateProject, deleteProject } = useData();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);
  const [historyProjectId, setHistoryProjectId] = useState<string | null>(null);

  const handleDonate = (project: Project) => {
    setSelectedProject(project);
    setShowDonateModal(true);
  };

  const handleAddProject = () => {
    setProjectToEdit(null);
    setShowAddEditModal(true);
  };

  const handleEditProject = (project: Project) => {
    setProjectToEdit(project);
    setShowAddEditModal(true);
  };

  const handleSaveProject = (projectData: Omit<Project, 'id' | 'raised' | 'supporters'>) => {
    if (projectToEdit) {
      updateProject(projectToEdit.id, projectData);
    } else {
      addProject(projectData);
    }
  };

  const handleDeleteProject = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete the project "${name}"? This action cannot be undone.`)) {
      deleteProject(id);
    }
  };

  const handleViewHistory = (projectId?: string) => {
    setHistoryProjectId(projectId || null);
    setShowHistoryModal(true);
  };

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

  return <>
    <motion.div variants={container} initial="hidden" animate="show" className="p-6 space-y-5">
      <motion.div variants={item} className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <FolderIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Projects</h2>
            <p className="text-sm text-slate-600">
              {isGuestMode ? 'Support our mission projects' : 'Making a global impact together'}
            </p>
          </div>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleViewHistory()}
              className="p-3 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-colors"
              title="Global Donation History"
            >
              <HistoryIcon className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddProject}
              className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg shadow-indigo-200"
            >
              <PlusIcon className="w-5 h-5" />
            </motion.button>
          </div>
        )}
      </motion.div>

      <div className="space-y-5">
        {projects.length === 0 ? (
          <div className="text-center py-12 bg-white border-2 border-dashed border-slate-200 rounded-3xl">
            <FolderIcon className="w-12 h-12 mx-auto mb-4 text-slate-300" />
            <p className="text-slate-500 font-medium">No projects found.</p>
            {isAdmin && (
              <button
                onClick={handleAddProject}
                className="mt-4 text-indigo-600 font-bold hover:underline"
              >
                Create your first project
              </button>
            )}
          </div>
        ) : (
          projects.map(project => {
            const progress = (project.raised / project.goal) * 100;
            return <motion.div key={project.id} variants={item} whileHover={{
              y: -6
            }} className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all relative group">
              {/* Admin Actions Overlay */}
              {isAdmin && (
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleViewHistory(project.id)}
                    className="p-2 bg-white/90 backdrop-blur-sm text-indigo-600 rounded-xl shadow-lg hover:bg-white transition-colors"
                    title="View project donations"
                  >
                    <HistoryIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEditProject(project)}
                    className="p-2 bg-white/90 backdrop-blur-sm text-blue-600 rounded-xl shadow-lg hover:bg-white transition-colors"
                    title="Edit project"
                  >
                    <Edit3Icon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProject(project.id, project.name)}
                    className="p-2 bg-white/90 backdrop-blur-sm text-red-600 rounded-xl shadow-lg hover:bg-white transition-colors"
                    title="Delete project"
                  >
                    <Trash2Icon className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="relative h-48 overflow-hidden">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-40 group-hover:opacity-30 transition-opacity`} />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <FolderIcon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm drop-shadow-md">
                      {project.location}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-black text-slate-900 text-xl tracking-tight">
                  {project.name}
                </h3>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 rounded-xl">
                    <HeartIcon className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-indigo-900 uppercase">
                      {project.focus}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-black text-slate-800">
                      {currency === 'USD' ? '$' : 'K'}{project.raised.toLocaleString()}
                    </span>
                    <span className="text-slate-500 font-bold">
                      of {currency === 'USD' ? '$' : 'K'}{project.goal.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                    <motion.div initial={{
                      width: 0
                    }} animate={{
                      width: `${Math.min(progress, 100)}%`
                    }} transition={{
                      duration: 1.5,
                      ease: 'easeOut'
                    }} className={`bg-gradient-to-r ${project.gradient} h-3 rounded-full relative shadow-sm`} />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <div className="flex items-center gap-1">
                      <UsersIcon className="w-3.5 h-3.5" />
                      <span>{project.supporters} supporters</span>
                    </div>
                    <span className="text-indigo-600">{Math.round(progress)}% Funded</span>
                  </div>
                </div>

                <motion.button whileHover={{
                  scale: 1.02
                }} whileTap={{
                  scale: 0.98
                }} onClick={() => handleDonate(project)} className={`w-full bg-gradient-to-r ${project.gradient} text-white py-4 rounded-2xl font-black shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2 uppercase tracking-wider text-sm`}>
                  {isGuestMode ? <>
                    <HeartIcon className="w-5 h-5" fill="white" />
                    Donate Now
                  </> : <>
                    {isAdmin ? 'Make a Personal Donation' : 'Support This Project'}
                    <ArrowRightIcon className="w-4 h-4" />
                  </>}
                </motion.button>
              </div>
            </motion.div>;
          })
        )}
      </div>
    </motion.div>

    <DonateToProjectModal
      isOpen={showDonateModal}
      onClose={() => {
        setShowDonateModal(false);
        setSelectedProject(null);
      }}
      project={selectedProject}
    />

    <AddEditProjectModal
      isOpen={showAddEditModal}
      onClose={() => {
        setShowAddEditModal(false);
        setProjectToEdit(null);
      }}
      onSave={handleSaveProject}
      project={projectToEdit}
    />

    <DonationHistoryModal
      isOpen={showHistoryModal}
      onClose={() => {
        setShowHistoryModal(false);
        setHistoryProjectId(null);
      }}
      projectId={historyProjectId}
    />
  </>;
}