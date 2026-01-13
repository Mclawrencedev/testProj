import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FolderIcon, MapPinIcon, TargetIcon, ImageIcon, PaletteIcon } from 'lucide-react';
import { Project } from '../../contexts/DataContext';

interface AddEditProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (project: Omit<Project, 'id' | 'raised' | 'supporters'>) => void;
    project?: Project | null;
}

const GRADIENTS = [
    { name: 'Blue', value: 'from-blue-600 to-cyan-600' },
    { name: 'Indigo', value: 'from-indigo-600 to-purple-600' },
    { name: 'Emerald', value: 'from-emerald-600 to-teal-600' },
    { name: 'Amber', value: 'from-amber-500 to-orange-600' },
    { name: 'Rose', value: 'from-rose-500 to-pink-600' }
];

export function AddEditProjectModal({ isOpen, onClose, onSave, project }: AddEditProjectModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        focus: '',
        image: '',
        goal: '',
        gradient: GRADIENTS[0].value
    });

    useEffect(() => {
        if (project) {
            setFormData({
                name: project.name,
                location: project.location,
                focus: project.focus,
                image: project.image,
                goal: project.goal.toString(),
                gradient: project.gradient
            });
        } else {
            setFormData({
                name: '',
                location: '',
                focus: '',
                image: '',
                goal: '',
                gradient: GRADIENTS[0].value
            });
        }
    }, [project, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            goal: parseFloat(formData.goal)
        });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={onClose}>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={e => e.stopPropagation()}
                        className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-bold text-slate-900">
                                {project ? 'Edit Project' : 'Add New Project'}
                            </h3>
                            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <FolderIcon className="w-4 h-4" /> Project Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g. Community Outreach"
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <MapPinIcon className="w-4 h-4" /> Location
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.location}
                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                                    placeholder="e.g. Local Community"
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <TargetIcon className="w-4 h-4" /> Focus / Mission
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.focus}
                                    onChange={e => setFormData({ ...formData, focus: e.target.value })}
                                    placeholder="e.g. Evangelism"
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <ImageIcon className="w-4 h-4" /> Image URL
                                </label>
                                <input
                                    type="url"
                                    required
                                    value={formData.image}
                                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://images.unsplash.com/..."
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    Funding Goal
                                </label>
                                <input
                                    type="number"
                                    required
                                    value={formData.goal}
                                    onChange={e => setFormData({ ...formData, goal: e.target.value })}
                                    placeholder="5000"
                                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:outline-none font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <PaletteIcon className="w-4 h-4" /> Theme Color
                                </label>
                                <div className="flex gap-2">
                                    {GRADIENTS.map(g => (
                                        <button
                                            key={g.value}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, gradient: g.value })}
                                            className={`w-8 h-8 rounded-full bg-gradient-to-br ${g.value} ${formData.gradient === g.value ? 'ring-2 ring-offset-2 ring-slate-800' : ''}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all mt-4"
                            >
                                {project ? 'Update Project' : 'Create Project'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
