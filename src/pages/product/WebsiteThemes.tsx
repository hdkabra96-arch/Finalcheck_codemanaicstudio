import React from 'react';
import { Layout, Palette, ShieldCheck, Gauge, Layers, CheckCircle2, Sparkles, Smartphone } from 'lucide-react';

export default function WebsiteThemes() {
  const themesList = [
    {
      title: 'Neon Slate Landing Theme',
      category: 'SaaS / Tech',
      gpts: '99/100 Mobile Speed',
      description: 'A beautiful dark-mode centered theme with customizable linear grids, motion entry triggers, and clean conversions lines.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Vogue Editorial Blog Theme',
      category: 'Creators / Portfolios',
      gpts: '100/100 Core Web Vitals',
      description: 'A warm light theme with luxury serif fonts, minimalist gutters, high-contrast imagery, and seamless RSS integration.',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
    }
  ];

  const valueProps = [
    {
      title: '100% Core Web Vitals',
      description: 'Coded with optimized semantic HTML, tiny CSS size footprint, and pre-rendered layout slots. Speed through audits.',
      icon: Gauge,
    },
    {
      title: 'Dynamic Style Guides',
      description: 'Change branding guidelines, fonts, borders, and margins across the entire ecosystem with clean Tailwind theme configs.',
      icon: Palette,
    },
    {
      title: 'Responsive & Accessible',
      description: 'Engineered for touch screen precision and screen-reader semantics. Built-in compliance checkpoints.',
      icon: Smartphone,
    },
    {
      title: 'SEO Preconfigured',
      description: 'Pre-integrated JSON-LD schema layouts, OpenGraph card tags, and perfect heading levels out of the box.',
      icon: Layers,
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(79,70,229,0.14),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PIXEL-PERFECT TAILWIND SCHEMAS</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              Website Theme Suite
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Ditch slow, bloated builders. Deploy stunning, fast website templates pre-optimized with Tailwind CSS, TypeScript routing, and semantic markup rules.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#themes"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition-all"
              >
                Browse Themes
              </a>
              <a
                href="#features"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-sm font-bold text-slate-300 border border-slate-800 transition-all"
              >
                Quality Standard
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Themes Showroom */}
      <div id="themes" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Our Premium Templates</h2>
          <p className="mt-4 text-slate-400 text-sm">Download source code folders and launch your site on Cloudflare or Netlify in minutes.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {themesList.map((theme) => (
            <div key={theme.title} className="group bg-slate-900/30 border border-slate-900 rounded-3xl overflow-hidden hover:border-slate-800 transition-all duration-300">
              <div className="relative aspect-video overflow-hidden border-b border-slate-900">
                <img
                  src={theme.image}
                  alt={theme.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur border border-slate-800 px-3 py-1 rounded-full text-[10px] font-bold text-slate-300">
                  {theme.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{theme.title}</h3>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {theme.gpts}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{theme.description}</p>
                <div className="flex space-x-3">
                  <button className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-bold text-white transition-all">
                    Live Demo
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition-all">
                    Buy Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Standards */}
      <div id="features" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {valueProps.map((prop) => {
            const Icon = prop.icon;
            return (
              <div key={prop.title} className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 hover:border-indigo-500/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{prop.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{prop.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
