import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { LogOutIcon, PackageIcon, DollarSignIcon } from 'lucide-react';
import { InventorySection } from './InventorySection';
import { OfferingsSection } from './OfferingsSection';
import { CurrencySelector } from './CurrencySelector';

export function InventoryDashboard() {
    const { user, logout } = useAuth();
    const [activeSection, setActiveSection] = useState('inventory');

    const sections = [
        { id: 'inventory', label: 'Inventory', icon: PackageIcon },
        { id: 'offerings', label: 'Offerings', icon: DollarSignIcon }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50">
            <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl flex flex-col">
                <motion.header
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-gradient-to-r from-slate-600 to-slate-800 text-white px-6 py-6 shadow-xl"
                >
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                <PackageIcon className="w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold">Church Connect</h1>
                                <p className="text-slate-200 text-sm">{user?.name}</p>
                            </div>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={logout}
                            className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"
                        >
                            <LogOutIcon className="w-5 h-5" />
                        </motion.button>
                    </div>
                    <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full inline-flex items-center gap-2">
                        <PackageIcon className="w-4 h-4" />
                        <span className="text-xs font-bold">Inventory Manager</span>
                    </div>
                </motion.header>

                <div className="bg-white/80 backdrop-blur-sm border-b border-slate-100 px-4 py-3 overflow-x-auto">
                    <div className="flex gap-2">
                        {sections.map(section => {
                            const Icon = section.icon;
                            return (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap text-sm font-semibold transition-all ${activeSection === section.id
                                            ? 'bg-gradient-to-r from-slate-600 to-slate-800 text-white shadow-lg'
                                            : 'text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {section.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex-1 overflow-auto">
                    {activeSection === 'inventory' && <InventorySection />}
                    {activeSection === 'offerings' && <OfferingsSection />}
                </div>

                {/* Currency Selector */}
                <div className="bg-white border-t border-slate-200 p-4">
                    <CurrencySelector />
                </div>
            </div>
        </div>
    );
}
