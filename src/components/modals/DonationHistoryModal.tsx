import { motion, AnimatePresence } from 'framer-motion';
import { X, HeartIcon, CalendarIcon } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

interface DonationHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectId?: string | null;
}

export function DonationHistoryModal({ isOpen, onClose, projectId }: DonationHistoryModalProps) {
    const { donations, currency } = useData();
    const currencySymbol = currency === 'USD' ? '$' : 'K';

    const filteredDonations = projectId
        ? donations.filter(d => d.projectId === projectId)
        : donations;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={onClose}>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={e => e.stopPropagation()}
                        className="bg-white rounded-3xl p-8 max-w-2xl w-full space-y-6 max-h-[80vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">Donation History</h3>
                                <p className="text-sm text-slate-500">View supporters and contributions</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {filteredDonations.length === 0 ? (
                                <div className="text-center py-12 text-slate-500">
                                    <HeartIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                    <p>No donations recorded yet.</p>
                                </div>
                            ) : (
                                filteredDonations.map((donation) => (
                                    <div key={donation.id} className="bg-slate-50 rounded-2xl p-5 flex items-center justify-between hover:bg-slate-100 transition-all border-2 border-transparent hover:border-indigo-100">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-lg ${donation.isAnonymous
                                                ? 'bg-gradient-to-br from-slate-400 to-slate-600'
                                                : 'bg-gradient-to-br from-indigo-500 to-purple-600'
                                                }`}>
                                                {donation.isAnonymous ? '?' : donation.userName.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                                    {donation.isAnonymous ? 'Anonymous Guest' : donation.userName}
                                                    {donation.isAnonymous && (
                                                        <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-[10px] uppercase tracking-wider">
                                                            Guest
                                                        </span>
                                                    )}
                                                </h4>
                                                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                                                    <span className="flex items-center gap-1">
                                                        <CalendarIcon className="w-3 h-3" /> {donation.date}
                                                    </span>
                                                    {!projectId && (
                                                        <span className="flex items-center gap-1 font-medium text-indigo-600">
                                                            <HeartIcon className="w-3 h-3" /> {donation.projectName}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-bold text-emerald-600">
                                                {currencySymbol}{donation.amount.toLocaleString()}
                                            </p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">
                                                Completed
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
