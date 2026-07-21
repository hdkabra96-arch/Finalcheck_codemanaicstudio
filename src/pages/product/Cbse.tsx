import React from 'react';
import { Book, Award, FileSpreadsheet, PlayCircle, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

export default function Cbse() {
  const assets = [
    {
      title: 'NCERT Textbook Solutions',
      description: 'Step-by-step solved questions for Math, Science, and Social Studies designed in strict accordance with the latest CBSE guidelines.',
      icon: Book,
    },
    {
      title: 'Mock Board Exams',
      description: 'Practice with timed mock environments replicating real Board exam formats with interactive automated evaluations.',
      icon: Award,
    },
    {
      title: 'Chapter Worksheets',
      description: 'Instantly download high-quality revision worksheets, key formulas, and high-yield summarized revision cards.',
      icon: FileSpreadsheet,
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.12),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CENTRAL BOARD SECONDARY CURRICULUM</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              CBSE Study Hub
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Unlock top-tier academic materials curated specifically for the CBSE curriculum. Prepare efficiently, track revision velocity, and secure maximum scores with pristine solved mock solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {assets.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 hover:border-blue-500/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
