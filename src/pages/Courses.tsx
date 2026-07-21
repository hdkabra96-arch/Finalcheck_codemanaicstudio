/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, DollarSign, CheckCircle2, ShieldCheck, X, GraduationCap, Globe } from 'lucide-react';
import { dbService, Course } from '../services/db';
import { useCurrency } from '../services/currency';

export default function Courses() {
  const { formatPrice } = useCurrency();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'All' | 'Programming' | 'Data Analytics'>('All');

  // Enrollment modal states
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [enrollStatus, setEnrollStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await dbService.getCourses();
        setCourses(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((c) => {
    return selectedTab === 'All' || c.category === selectedTab;
  });

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !studentEmail.trim()) return;

    setEnrollStatus('submitting');
    setTimeout(() => {
      setEnrollStatus('success');
      setStudentName('');
      setStudentEmail('');
      setTimeout(() => {
        setActiveCourse(null);
        setEnrollStatus('idle');
      }, 4000);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Background blurs */}
      <div className="absolute top-1/4 -right-12 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-12 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page titles */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Academy</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Structured Professional Training Courses</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Acquire specialized enterprise engineering skills. We compile modern courses covering advanced object programming compilers and analytical star dashboards.
          </p>
        </div>

        {/* Tab selection toolbar */}
        <div className="flex items-center justify-center space-x-2 bg-slate-900/30 border border-slate-900 rounded-2xl p-2 max-w-sm mx-auto mb-14 backdrop-blur-sm shadow-xl">
          {(['All', 'Programming', 'Data Analytics'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`w-full text-center py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${
                selectedTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Courses Cards Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
            <span className="text-xs text-slate-500 font-mono">Compiling syllabus logs...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden hover:border-indigo-500/20 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between group"
              >
                
                {/* Visual Thumbnail */}
                <div className="relative h-48 bg-slate-900">
                  <img
                    src={c.thumbnail_url}
                    alt={c.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/95 border border-slate-800 text-[10px] font-bold text-indigo-400 uppercase tracking-widest px-2.5 py-1 rounded">
                    {c.category}
                  </div>
                </div>

                {/* Course Details Body */}
                <div className="p-5 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-md font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {c.description}
                    </p>
                  </div>

                  {/* Syllabus Stats */}
                  <div className="pt-3 border-t border-slate-900 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center space-x-1.5 text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{c.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-200 font-extrabold justify-end">
                      <Globe className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{formatPrice(c.price, 0, c.regional_prices)}</span>
                    </div>
                  </div>
                </div>

                {/* Enroll Trigger buttons */}
                <div className="border-t border-slate-900 p-4 bg-slate-950/40">
                  <button
                    onClick={() => setActiveCourse(c)}
                    className="w-full text-center py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
                  >
                    Enroll Now
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* ENROLLMENT OVERLAY MODAL */}
        {activeCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-slate-950 border border-slate-850 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 relative animate-scale-in space-y-4">
              
              {/* Close Pin */}
              <button
                onClick={() => setActiveCourse(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-3 pb-3 border-b border-slate-900">
                <div className="p-2 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-xl">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Enroll in Course Academy</h3>
                  <p className="text-[10px] text-slate-400">Class: <span className="text-indigo-400 font-bold">"{activeCourse.title}"</span></p>
                </div>
              </div>

              {enrollStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-900 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-md font-bold text-white">Enrollment Initialized!</span>
                  <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                    Success! You are registered. An email containing your course portal credentials, syllabus schedule, and Telegram community link has been sent to your inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnrollSubmit} className="space-y-4">
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Student Full Name</label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Student Email Address</label>
                    <input
                      type="email"
                      required
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-xl space-y-1.5">
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">Investment Invoice</span>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Tuition Fee:</span>
                      <span className="text-white font-bold">{formatPrice(activeCourse.price, 0, activeCourse.regional_prices)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Duration:</span>
                      <span className="text-white font-mono">{activeCourse.duration}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setActiveCourse(null)}
                      className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={enrollStatus === 'submitting'}
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-750 text-white rounded-xl text-xs font-bold transition-all shadow-lg"
                    >
                      {enrollStatus === 'submitting' ? 'Enrolling...' : 'Confirm Enrollment'}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
