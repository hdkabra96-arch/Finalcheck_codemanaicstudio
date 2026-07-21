import React from 'react';
import { Image as ImageIcon, Zap, Sparkles, Sliders, Crop, CheckCircle2, Cloud } from 'lucide-react';

export default function ImageSolution() {
  const tools = [
    {
      title: 'Background Remover',
      description: 'Isolate subjects with extreme edge fidelity in less than 2 seconds using fast local model processors.',
      icon: Crop,
    },
    {
      title: 'AI Upscaler',
      description: 'Super-resolve noisy images up to 400% resolution with intelligent details synthesis and noise-cleaning.',
      icon: Sparkles,
    },
    {
      title: 'Batch Compressor',
      description: 'Compress thousands of WebP, PNG, and JPEG assets concurrently directly in your browser. Zero server lag.',
      icon: Zap,
    },
    {
      title: 'Dynamic Retouching',
      description: 'Tune highlights, exposure, color contrast, and apply advanced lookup tables (LUTs) in real-time.',
      icon: Sliders,
    }
  ];

  const packages = [
    {
      name: 'Creator Pack',
      price: '$29',
      billing: 'one-time',
      features: ['Unlimited browser compressing', 'Background removal (500/mo)', 'AI Upscale (up to 2K)', 'Regular Updates'],
      popular: false
    },
    {
      name: 'Studio Pro Suite',
      price: '$69',
      billing: 'one-time',
      features: ['Unlimited background removals', 'AI Upscale (up to 8K)', 'Custom batch automation presets', 'WebRTC collaborative canvases', 'Lifetime priority support'],
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.1),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ULTRA-FAST IMAGE COMPUTATION ENGINE</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white">
              All Image Solution
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Scale, optimize, retouch, and transform your digital assets. Build lightning-fast graphic assets for your landing pages, ads, and galleries with zero visual quality loss.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#pricing"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all"
              >
                Acquire License
              </a>
              <a
                href="#features"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-sm font-bold text-slate-300 border border-slate-800 transition-all"
              >
                Explore Engine Tools
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div id="features" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Pixel-Perfect Performance</h2>
          <p className="mt-4 text-slate-400 text-sm">Engineered with high-speed WebAssembly routines for high-fidelity asset preparation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 hover:border-emerald-500/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-emerald-400" />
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
          <h2 className="text-3xl font-bold tracking-tight">Simple Pricing Plans</h2>
          <p className="mt-4 text-slate-400 text-sm">Flexible licensing with premium performance. One-time payment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-3xl p-8 border transition-all duration-300 ${
                pkg.popular
                  ? 'bg-emerald-950/20 border-emerald-500/50 shadow-xl shadow-emerald-500/5'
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
                  <span className="bg-emerald-600 text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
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
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/10'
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
