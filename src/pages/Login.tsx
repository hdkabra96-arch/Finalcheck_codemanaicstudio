/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Terminal, ArrowRight, ShieldCheck, Sparkles, LogIn } from 'lucide-react';
import { dbService } from '../services/db';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setLoading(true);
    setErrorMsg('');
    try {
      await dbService.login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (role: 'admin' | 'editor') => {
    setEmail(role === 'admin' ? 'admin@codemanaic.com' : 'editor@codemanaic.com');
    setPassword(role === 'admin' ? 'admin123' : 'editor123');
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16 flex items-center justify-center">
      
      {/* Visual glowing layout */}
      <div className="absolute top-1/3 -left-12 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 -right-12 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-md w-full px-4 relative z-10 animate-scale-in">
        
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-[60px] pointer-events-none"></div>

          {/* Logo Heading */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg mb-1">
              <Terminal className="w-5.5 h-5.5" />
            </div>
            <h1 className="text-xl font-black tracking-tight uppercase">Client Access Portal</h1>
            <p className="text-xs text-slate-400">Log in to view courses, submit enquiries, and manage resources.</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                />
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Password</label>
                <button
                  type="button"
                  onClick={() => alert('Demo Feature: Simulating Forgot Password link. Please use the Admin/Editor quick keys for instant login.')}
                  className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                />
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 bg-rose-950/40 border border-rose-900 text-rose-300 text-xs rounded-lg text-center font-semibold leading-relaxed">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-750 text-white rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>

          </form>

          {/* Simulated / Quick Login Buttons for easy exploration */}
          <div className="space-y-3 pt-3 border-t border-slate-900">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block text-center">Quick Sim Key Login</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="px-3 py-2 bg-blue-950/40 hover:bg-blue-950/60 border border-blue-900 text-blue-300 rounded-xl text-[10px] font-bold transition-all"
              >
                Lead Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('editor')}
                className="px-3 py-2 bg-purple-950/40 hover:bg-purple-950/60 border border-purple-900 text-purple-300 rounded-xl text-[10px] font-bold transition-all"
              >
                Content Editor
              </button>
            </div>
            <div className="p-2.5 bg-indigo-950/20 border border-indigo-900/30 rounded-lg text-[10px] text-indigo-300 text-center leading-relaxed">
              <Sparkles className="w-3.5 h-3.5 inline mr-1 text-indigo-400" /> Use keys above to instantly access the Dashboard with all admin features.
            </div>
          </div>

          <div className="text-center text-xs text-slate-500 pt-1">
            <span>Don't have an account? </span>
            <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-bold">
              Register here
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
