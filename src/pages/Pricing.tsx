/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, HelpCircle, AlertCircle, Quote } from 'lucide-react';
import { useCurrency } from '../services/currency';

export default function Pricing() {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState<'websites' | 'android' | 'software'>('websites');

  const websitePackages = [
    {
      name: 'Basic Web Pack',
      priceUSD: 999,
      sub: 'Perfect for landing portfolios & early prototypes.',
      features: [
        'Single responsive landing layout',
        'Tailwind styling custom layout',
        'Contact Form integration',
        'Standard core speed optimizations',
        '2 rounds visual corrections',
        '30 Days technical maintenance'
      ],
      popular: false
    },
    {
      name: 'Standard Engine',
      priceUSD: 1999,
      sub: 'Ideal for dynamic corporate organizations.',
      features: [
        'Up to 6 fully integrated React views',
        'Global content search routing',
        'LocalStorage / Client caching',
        'Intermediate SEO keyword tagging',
        'Embedded social dashboards',
        '60 Days server support & edits'
      ],
      popular: true
    },
    {
      name: 'Premium SaaS System',
      priceUSD: 3499,
      sub: 'For full operational software systems.',
      features: [
        'Unlimited views & sub-nested directories',
        'Real-time Supabase Auth integrations',
        'Full SQL Schema & custom triggers',
        'Advanced visual data graphs (D3)',
        'Stripe Checkout API pipelines',
        '1 Year priority 24/7 support'
      ],
      popular: false
    }
  ];

  const androidPackages = [
    {
      name: 'Basic Android Pack',
      priceUSD: 1999,
      sub: 'Single view utilities or companion products.',
      features: [
        'Jetpack Compose single layout',
        'Offline Room SQLite data save',
        'Local notification triggers',
        'Standard vector icons packing',
        'Google Play Store submission'
      ],
      popular: false
    },
    {
      name: 'Business Application',
      priceUSD: 3499,
      sub: 'For localized trade and support ecosystems.',
      features: [
        'Multi-screen tabbed navigation layout',
        'Central cloud API sync adapter',
        'Firebase Cloud Messaging push setups',
        'Camera, File, or Location API support',
        '90 Days crash monitor response logs'
      ],
      popular: true
    },
    {
      name: 'Enterprise App Suite',
      priceUSD: 5999,
      sub: 'Comprehensive offline-first heavy networks.',
      features: [
        'Decoupled Clean Architecture (MVVM)',
        'Fully redundant offline sync mechanisms',
        'Custom interactive map plotting (Google)',
        'Biometric Auth key security access',
        'Continuous Play Store track monitoring'
      ],
      popular: false
    }
  ];

  const handlePlanSelect = (category: string, packageName: string) => {
    navigate(`/contact?subject=Quote Request for ${category} - ${packageName}&message=Hello Codemanaic Studio, I would like to request a formal quote for your "${packageName}" package within the "${category}" division.`);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Visual glowing elements */}
      <div className="absolute top-1/4 -left-12 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page title */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Packaging</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Structured, Predictable Investment Plans</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            We provide transparent development scopes. Choose a model that matches your current workflow scale, or contact us to build a completely bespoke quote.
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex items-center justify-center space-x-2 bg-slate-900/30 border border-slate-900 rounded-2xl p-2 max-w-md mx-auto mb-14 backdrop-blur-sm shadow-xl">
          <button
            onClick={() => setActiveTab('websites')}
            className={`w-full text-center py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all ${
              activeTab === 'websites' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            Websites
          </button>
          <button
            onClick={() => setActiveTab('android')}
            className={`w-full text-center py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all ${
              activeTab === 'android' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            Android
          </button>
          <button
            onClick={() => setActiveTab('software')}
            className={`w-full text-center py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all ${
              activeTab === 'software' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            Software
          </button>
        </div>

        {/* Dynamic Packaging views */}
        {activeTab === 'websites' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {websitePackages.map((pkg, i) => (
              <div
                key={i}
                className={`bg-slate-950 border rounded-2xl p-8 flex flex-col justify-between relative shadow-xl transition-all duration-300 hover:scale-[1.01] ${
                  pkg.popular
                    ? 'border-indigo-500 shadow-indigo-500/5 bg-gradient-to-t from-slate-950 to-indigo-950/20'
                    : 'border-slate-900'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute top-4 right-4 bg-indigo-600 text-[9px] font-extrabold text-white px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                )}
                
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-sm font-bold text-slate-300 block">{pkg.name}</span>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white">{formatPrice(pkg.priceUSD)}</span>
                      <span className="text-[10px] text-slate-500 uppercase font-bold">One-time</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed pt-1">{pkg.sub}</p>
                  </div>

                  <ul className="space-y-3.5 border-t border-slate-900 pt-5">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-400">
                        <div className="p-0.5 bg-indigo-950 text-indigo-400 rounded mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => handlePlanSelect('Website Development', pkg.name)}
                    className={`w-full py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1 ${
                      pkg.popular
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                    }`}
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'android' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {androidPackages.map((pkg, i) => (
              <div
                key={i}
                className={`bg-slate-950 border rounded-2xl p-8 flex flex-col justify-between relative shadow-xl transition-all duration-300 hover:scale-[1.01] ${
                  pkg.popular
                    ? 'border-indigo-500 shadow-indigo-500/5 bg-gradient-to-t from-slate-950 to-indigo-950/20'
                    : 'border-slate-900'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute top-4 right-4 bg-indigo-600 text-[9px] font-extrabold text-white px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                )}
                
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-sm font-bold text-slate-300 block">{pkg.name}</span>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white">{formatPrice(pkg.priceUSD)}</span>
                      <span className="text-[10px] text-slate-500 uppercase font-bold">One-time</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed pt-1">{pkg.sub}</p>
                  </div>

                  <ul className="space-y-3.5 border-t border-slate-900 pt-5">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-400">
                        <div className="p-0.5 bg-indigo-950 text-indigo-400 rounded mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => handlePlanSelect('Android Development', pkg.name)}
                    className={`w-full py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1 ${
                      pkg.popular
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                    }`}
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'software' && (
          <div className="max-w-4xl mx-auto bg-slate-950 border border-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden mb-16">
            <div className="absolute top-0 right-0 w-84 h-84 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-5">
                <div className="p-2.5 bg-indigo-950/40 border border-indigo-900 text-indigo-400 rounded-2xl w-fit">
                  <Quote className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black">Bespoke Custom Software Architecture</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Enterprise dashboards, offline transport grids, specific API translation adaptors, and specialized LLM multi-agents do not always fit preloaded pricing cards.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We formulate custom scoping documents mapping your exact API endpoints and payload counts, guaranteeing a secure relational build.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 space-y-4">
                <span className="text-[10px] font-bold text-indigo-400 tracking-wider uppercase block">Corporate Consulting</span>
                <div className="space-y-2">
                  <span className="text-md font-bold text-white block">Custom Scopes Starting from {formatPrice(2999)}</span>
                  <p className="text-xs text-slate-400">Includes database architecture, wireframing prototyping, testing schedules, and deployment checklists.</p>
                </div>
                <button
                  onClick={() => navigate('/contact?subject=Bespoke Custom Software Scoping')}
                  className="w-full text-center py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
                >
                  Request Bespoke Quote
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Helpful Scoping note banner */}
        <div className="max-w-5xl mx-auto bg-indigo-950/20 border border-indigo-900/30 p-4 rounded-xl flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-400 leading-relaxed">
            <span className="font-bold text-indigo-300">Scoping Guarantee:</span> All projects include robust visual Figma wireframing blueprints, daily code commits, a live staging environment on Vercel or Cloud Run, and clean documented TypeScript codebases upon completion.
          </div>
        </div>

      </div>
    </div>
  );
}
