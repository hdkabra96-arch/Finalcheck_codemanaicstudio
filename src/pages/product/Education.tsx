import React from 'react';
import { BookOpen, Award, GraduationCap, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Education() {
  const branches = [
    {
      title: 'CBSE Syllabus Portal',
      description: 'Explore targeted NCERT solutions, mock examination portals, and chapter-by-chapter revision worksheets.',
      path: '/product/education/cbse',
      badge: 'Board Prep',
      color: 'border-blue-500/30 hover:border-blue-500/60'
    },
    {
      title: 'GSEB Study Engine',
      description: 'State board expert papers, solved question banks, and localized educational resources in Gujarati and English.',
      path: '/product/education/gseb',
      badge: 'State Curriculum',
      color: 'border-emerald-500/30 hover:border-emerald-500/60'
    },
    {
      title: 'College Planner Suite',
      description: 'GPA computation engines, credit hour logbooks, syllabus schedules, and cooperative campus study hubs.',
      path: '/product/education/college',
      badge: 'Higher Ed',
      color: 'border-indigo-500/30 hover:border-indigo-500/60'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.12),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DIGITAL EDUCATION WORKSPACES</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              Education Portals
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Accelerate curriculum preparation and academic productivity. Choose your learning path to access custom schedules, solved notes, and mock board papers.
            </p>
          </div>
        </div>
      </div>

      {/* Portals List */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {branches.map((branch) => (
            <div key={branch.title} className={`bg-slate-900/40 border rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${branch.color}`}>
              <div>
                <span className="inline-block bg-slate-950 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-bold text-slate-400 mb-4">
                  {branch.badge}
                </span>
                <h3 className="text-xl font-bold text-white mb-3">{branch.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{branch.description}</p>
              </div>
              <Link
                to={branch.path}
                className="w-full py-3 rounded-xl bg-slate-950 border border-slate-800 hover:bg-slate-900 text-xs font-bold text-center flex items-center justify-center space-x-2 transition-all group"
              >
                <span>Enter Portal</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
