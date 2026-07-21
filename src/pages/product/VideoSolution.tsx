import React from 'react';
import { Video, Film, Play, Scissors, Layers, CheckCircle2, Sparkles, Sliders } from 'lucide-react';

export default function VideoSolution() {
  const tools = [
    {
      title: 'High-Fidelity Transcoder',
      description: 'Convert videos into multiple high-resolution streaming formats using optimized in-browser FFmpeg structures.',
      icon: Film,
    },
    {
      title: 'Precision Trimming & Stitching',
      description: 'Cut, splice, merge, and adjust speed with frame-accurate precision directly on our dynamic multi-track timeline.',
      icon: Scissors,
    },
    {
      title: 'Dynamic Overlays',
      description: 'Apply high-fidelity subtitles, brand watermarks, background music mixers, and elegant transitions.',
      icon: Layers,
    },
    {
      title: 'Video Retouching',
      description: 'Instantly enhance clips with smart brightness stabilization, high-end filters, and audio level-limiters.',
      icon: Sliders,
    }
  ];

  const packages = [
    {
      name: 'Creator Edition',
      price: '$49',
      billing: 'one-time',
      features: ['Up to 1080p transcodes', 'Standard multi-track editor', 'Basic audio mixers', '6 Months Updates'],
      popular: false
    },
    {
      name: 'Pro Broadcaster',
      price: '$99',
      billing: 'one-time',
      features: ['Up to 8K & HDR exports', 'Advanced smart subtitles generator', 'Automated audio compression (limiters)', 'Priority support channels', 'Lifetime free engine upgrades'],
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.12),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-purple-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>REAL-TIME IN-BROWSER TRANSCODING</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              All Video Solution
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Compile clips, manage video channels, apply beautiful graphic overlays, and transcode content without uploading bulky files to slow servers. Secure, private, and lightning fast.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#pricing"
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-bold text-white shadow-lg shadow-purple-600/20 transition-all"
              >
                Get Started
              </a>
              <a
                href="#features"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-sm font-bold text-slate-300 border border-slate-800 transition-all"
              >
                Review Tools
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Professional Video Workspace</h2>
          <p className="mt-4 text-slate-400 text-sm">Empower your content creations with modular client-side editing capabilities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 hover:border-purple-500/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Flexible Broadcaster Pricing</h2>
          <p className="mt-4 text-slate-400 text-sm">Secure your developer or creative license. No recurring fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-3xl p-8 border transition-all duration-300 ${
                pkg.popular
                  ? 'bg-purple-950/20 border-purple-500/50 shadow-xl shadow-purple-500/5'
                  : 'bg-slate-900/40 border-slate-900'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-4xl font-extrabold tracking-tight text-white">{pkg.price}</span>
                    <span className="ml-1 text-xs text-slate-400">/{pkg.billing}</span>
                  </div>
                </div>
                {pkg.popular && (
                  <span className="bg-purple-600 text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
                    Best Value
                  </span>
                )}
              </div>

              <ul className="mt-8 space-y-4 border-t border-slate-900 pt-6">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start space-x-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full py-3 rounded-xl text-xs font-bold transition-all ${
                  pkg.popular
                    ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/10'
                    : 'bg-slate-800 hover:bg-slate-750 text-slate-300'
                }`}
              >
                Acquire License
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
