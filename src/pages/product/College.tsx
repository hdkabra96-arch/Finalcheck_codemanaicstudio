import React from 'react';
import { Calendar, Percent, Users, MessageSquare, BookOpen, Sparkles } from 'lucide-react';

export default function College() {
  const planners = [
    {
      title: 'GPA & CGPA Calculator',
      description: 'Accurately map credit hours and semester grades to evaluate overall dynamic GPA tracks and custom thresholds.',
      icon: Percent,
    },
    {
      title: 'Credit Hour Logbook',
      description: 'Log and structure graduation requirements, course syllabus timelines, and lecture schedules easily.',
      icon: Calendar,
    },
    {
      title: 'Study Room Schedulers',
      description: 'Coordinate digital peer review sessions, share interactive documents, and work together with chat utilities.',
      icon: Users,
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
              <span>HIGHER EDUCATION WORKFLOW UTILITIES</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              College Planner Suite
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Elevate college productivity. Track assignment deadlines, schedule research milestones, calculate weighted grades, and connect with peer groups via integrated project channels.
            </p>
          </div>
        </div>
      </div>

      {/* Planners Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {planners.map((plan) => {
            const Icon = plan.icon;
            return (
              <div key={plan.title} className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 hover:border-indigo-500/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{plan.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{plan.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
