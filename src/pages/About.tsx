/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Target, Eye, ShieldCheck, HeartHandshake, Award, Activity, HelpCircle } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '250+', label: 'Projects Completed', description: 'Fully tailored web, native app, and cloud deployments.' },
    { value: '120+', label: 'Global Clients', description: 'From high-potential startups to multinational logistics centers.' },
    { value: '15+', label: 'Countries Served', description: 'Providing seamless engineering services across four continents.' },
    { value: '10+', label: 'Years Experience', description: 'Leading technologies from legacy builds to modern React compilers.' }
  ];

  const coreValues = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Uncompromised Integrity',
      desc: 'We operate with absolute transparency. You get complete code ownership, clear license tokens, and weekly diagnostic logs.'
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-blue-400" />,
      title: 'Obsessive Quality',
      desc: 'We do not rush. Every component is audited for responsiveness, color contrasts, keyboard navigation, and memory cleanups.'
    },
    {
      icon: <Award className="w-5 h-5 text-indigo-400" />,
      title: 'Adaptive Strategy',
      desc: 'We match our development cycles to your business goals, integrating analytics trackers to guarantee operational ROI.'
    }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Visual Accents */}
      <div className="absolute top-20 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Organization</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">The Core Behind Codemanaic Studio</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Founded by a collective of seasoned software engineers and systems designers, we specialize in bridging the gap between innovative visual design and scalable technical architecture.
          </p>
        </div>

        {/* Story, Mission, Vision Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
          
          {/* Story Card */}
          <div className="bg-slate-900/40 border border-slate-900 p-8 rounded-2xl space-y-4 shadow-xl">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase block">Company Story</span>
            <h2 className="text-lg font-bold">From Independent Coders to Global Studio</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Codemanaic Studio began as a remote consulting hub helping early-stage companies build prototypes. Over the past decade, we expanded our workflows to deliver high-performance enterprise systems, custom Android software, and conversation-led AI systems.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Today, we are a global group of digital craftsmen, trusted by operations managers and startup founders to bring custom visual projects into reality.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-slate-900/40 border border-slate-900 p-8 rounded-2xl space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-blue-950 rounded-lg border border-blue-800">
                  <Target className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Our Mission</span>
              </div>
              <h2 className="text-lg font-bold">Unlocking Global Scaling For Businesses</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                To design, build, and deploy premium, secure, and blazing-fast web and mobile solutions that remove operational drag, capture organic user intent, and turn digital presence into real-world business growth.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-900/60 text-[11px] font-semibold text-slate-500">
              Reliable code engineered for longevity.
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-slate-900/40 border border-slate-900 p-8 rounded-2xl space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-purple-950 rounded-lg border border-purple-800">
                  <Eye className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-xs font-bold text-purple-400 tracking-wider uppercase">Our Vision</span>
              </div>
              <h2 className="text-lg font-bold">Structuring Future Web Ecosystems</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                To become the premier engineering studio where complex system backends are paired seamlessly with stunning fluid interfaces, creating highly integrated corporate software that empowers people worldwide.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-900/60 text-[11px] font-semibold text-slate-500">
              Clean systems leading the digital horizon.
            </div>
          </div>

        </div>

        {/* Core Values Section */}
        <div className="max-w-5xl mx-auto space-y-12 mb-20">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase">The Principles</span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Our Absolute Commitments</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-900 p-6 rounded-2xl space-y-3 shadow-md">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800">
                  {val.icon}
                </div>
                <h3 className="text-sm font-bold text-white">{val.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Stats Block */}
        <div className="max-w-5xl mx-auto bg-slate-950 border border-slate-900 rounded-2xl p-8 sm:p-10 shadow-2xl relative">
          <div className="absolute left-0 bottom-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-[60px] pointer-events-none"></div>
          
          <div className="text-center mb-10">
            <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">By The Numbers</span>
            <h3 className="text-lg font-bold mt-1 text-white">Our Compounded Industry Impact</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-2 text-center sm:text-left border-t border-slate-900 pt-4">
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-indigo-500 block">
                  {stat.value}
                </span>
                <span className="text-xs font-bold text-slate-200 block">{stat.label}</span>
                <p className="text-[11px] text-slate-400 leading-normal">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
