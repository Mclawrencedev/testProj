import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogInIcon, UserIcon, LockIcon, SparklesIcon, ShieldCheckIcon, EyeIcon, EyeOffIcon, HeartIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const {
    login
  } = useAuth();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    const success = login(email, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
      setIsLoading(false);
    }
  };
  const handleGuestLogin = async () => {
    setError('');
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    login('guest', 'guest');
  };
  const quickLogin = (role: string) => {
    const credentials: Record<string, {
      email: string;
      password: string;
    }> = {
      admin: {
        email: 'admin@church.com',
        password: 'admin123'
      },
      treasurer: {
        email: 'treasurer@church.com',
        password: 'treasurer123'
      },
      pastor: {
        email: 'pastor@church.com',
        password: 'pastor123'
      },
      secretary: {
        email: 'secretary@church.com',
        password: 'secretary123'
      },
      member: {
        email: 'member@church.com',
        password: 'member123'
      }
    };
    const cred = credentials[role];
    setEmail(cred.email);
    setPassword(cred.password);
  };
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-50 flex items-center justify-center p-6">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-sky-400/20 to-blue-400/20 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.5
    }} className="relative w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-lg shadow-blue-500/30">
              <SparklesIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Church Connect
              </h1>
              <p className="text-slate-600 mt-2">Sign in to your account</p>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Email or Username
              </label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all bg-white font-medium" required />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="w-full pl-12 pr-12 py-4 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all bg-white font-medium" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  {showPassword ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && <motion.div initial={{
            opacity: 0,
            y: -10
          }} animate={{
            opacity: 1,
            y: 0
          }} className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-red-700 text-sm font-medium">
                {error}
              </motion.div>}

            {/* Submit Button */}
            <motion.button type="submit" disabled={isLoading} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all flex items-center justify-center gap-3 text-lg disabled:opacity-50">
              {isLoading ? <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" /> : <>
                  <LogInIcon className="w-5 h-5" />
                  Sign In
                </>}
            </motion.button>
          </form>

          {/* OR Separator */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-slate-500 font-semibold">
                OR
              </span>
            </div>
          </div>

          {/* Guest Login Button */}
          <motion.button type="button" onClick={handleGuestLogin} disabled={isLoading} whileHover={{
          scale: 1.02
        }} whileTap={{
          scale: 0.98
        }} className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-3 text-lg disabled:opacity-50">
            <HeartIcon className="w-5 h-5" fill="white" />
            Continue as Guest
          </motion.button>

          {/* Demo Credentials */}
          <div className="pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center mb-4 font-medium">
              Quick Login (Demo)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[{
              role: 'admin',
              label: 'Admin'
            }, {
              role: 'treasurer',
              label: 'Treasurer'
            }, {
              role: 'pastor',
              label: 'Pastor'
            }, {
              role: 'secretary',
              label: 'Secretary'
            }, {
              role: 'member',
              label: 'Member'
            }].map(item => <button key={item.role} type="button" onClick={() => quickLogin(item.role)} className="px-3 py-2 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5">
                  <ShieldCheckIcon className="w-3 h-3" />
                  {item.label}
                </button>)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-slate-500 mt-6">
          © 2024 Church Connect. All rights reserved.
        </p>
      </motion.div>
    </div>;
}