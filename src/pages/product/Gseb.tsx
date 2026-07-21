import React from 'react';
import { Library, Scroll, ClipboardList, HelpCircle, GraduationCap, Sparkles } from 'lucide-react';

export default function Gseb() {
  const elements = [
    {
      title: 'Multilingual Study Guides',
      description: 'Access complete textbooks, notes, and curriculum guides available concurrently in both Gujarati and English mediums.',
      icon: Library,
    },
    {
      title: 'Solved Board Papers',
      description: 'Review over 10 years of solved GSEB annual examination answer papers with official answer key breakdowns.',
      icon: Scroll,
    },
    {
      title: 'Expert Subject Video Guides',
      description: 'Stream structured lectures covering crucial chapters of Physics, Chemistry, Math, and Biology.',
      icon: ClipboardList,
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.1),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GUJARAT SECONDARY EDUCATION BOARD ENGINE</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              GSEB Prep Station
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Ace your GSEB examinations. Gain access to premium mock modules, high-scoring formulas, chapter summaries, and dedicated bilingual subject walkthroughs.
            </p>
          </div>
        </div>
      </div>

      {/* Elements Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {elements.map((elem) => {
            const Icon = elem.icon;
            return (
              <div key={elem.title} className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 hover:border-emerald-500/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{elem.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{elem.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
