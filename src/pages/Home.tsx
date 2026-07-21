/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Code, Cpu, Smartphone, Sparkles, TrendingUp, ChevronRight, Zap, Target, Users, Check, HelpCircle, AlertCircle, Quote } from 'lucide-react';
import { useCurrency } from '../services/currency';

export default function Home() {
  const navigate = useNavigate();
  const { formatPrice, detectedRegion, selectedCurrency, isDetecting } = useCurrency();
  const [activeTab, setActiveTab] = useState<'websites' | 'android' | 'software'>('websites');

  const renderGreeting = () => {
    if (isDetecting) {
      return (
        <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-400 animate-pulse">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping"></div>
          <span>Locating nearest server...</span>
        </div>
      );
    }

    const hasRegion = detectedRegion && detectedRegion !== 'Unknown' && detectedRegion !== '';
    const flag = selectedCurrency?.flag || '🌐';
    const regionName = hasRegion ? detectedRegion : 'your region';

    return (
      <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300 transition-all duration-300">
        <span className="text-sm">{flag}</span>
        <span>
          Greetings from <strong className="text-white font-extrabold">{regionName}</strong>! All packages are optimized for you.
        </span>
      </div>
    );
  };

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

  const stats = [
    { value: '250+', label: 'Projects Completed' },
    { value: '120+', label: 'Happy Clients' },
    { value: '15+', label: 'Countries Served' },
    { value: '10+', label: 'Years Experience' }
  ];

  const categories = [
    {
      icon: <Code className="w-5 h-5 text-blue-400" />,
      title: 'Modern Websites',
      desc: 'Dynamic, high-speed interfaces built using React, Vite, and tailwind. Core focus on conversions and lightning SEO.'
    },
    {
      icon: <Smartphone className="w-5 h-5 text-indigo-400" />,
      title: 'Android & Flutter',
      desc: 'Pixel-perfect mobile engines compiled using Jetpack Compose and Flutter, bringing rich features to native ecosystems.'
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      title: 'AI Workflows',
      desc: 'Custom automation, LLM API integrations, and smart conversation assistants configured for automated customer pipelines.'
    }
  ];

  const features = [
    {
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      title: 'Blazing Performance',
      desc: 'We optimize core web vitals and database queries to ensure millisecond load times.'
    },
    {
      icon: <Target className="w-5 h-5 text-sky-400" />,
      title: 'Clean Architecture',
      desc: 'Our codebases are decoupled, heavily commented, and built with solid software engineering patterns.'
    },
    {
      icon: <Users className="w-5 h-5 text-emerald-400" />,
      title: 'Client Collaboration',
      desc: 'Continuous sprint updates, transparent staging environments, and prompt feedback responses.'
    }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Decorative Interactive Shapes */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] animate-pulse pointer-events-none"></div>
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] animate-pulse pointer-events-none delay-1000"></div>
      <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Floating Particle Orbs */}
      <div className="absolute top-40 left-10 w-2 h-2 bg-blue-400 rounded-full animate-bounce pointer-events-none" style={{ animationDuration: '4s' }}></div>
      <div className="absolute top-80 right-24 w-3.5 h-3.5 bg-indigo-500 rounded-full animate-pulse pointer-events-none" style={{ animationDuration: '6s' }}></div>
      <div className="absolute bottom-40 left-1/4 w-2.5 h-2.5 bg-purple-400 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '8s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto space-y-6 pt-10 pb-20">
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EXPERT SOFTWARE ENGINEERING & MARKETING</span>
            </div>
            {renderGreeting()}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] animate-slide-up">
            Transform Your Ideas Into{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Powerful Digital Solutions
            </span>
          </h1>

          <p className="text-md sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We design modern websites, Android applications, AI solutions, and software that help businesses grow.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/40 transition-all hover:scale-102 active:scale-98"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all hover:scale-102 active:scale-98"
            >
              <span>View Portfolio</span>
            </Link>
          </div>

        </div>

        {/* METRICS / STATISTICS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-28">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-slate-900/40 border border-slate-900/80 backdrop-blur-sm p-6 rounded-2xl text-center hover:border-indigo-500/20 transition-all group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 font-semibold tracking-wide uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CAPABILITIES / CORE FOCUS */}
        <div className="space-y-16 mb-28">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase">What We Master</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Our Primary Operational Segments</h2>
            <p className="text-sm text-slate-400">Custom frameworks assembled from modular structures for immediate deployment.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-900 p-8 rounded-2xl space-y-4 hover:border-indigo-500/30 hover:bg-slate-900/20 transition-all duration-300 shadow-xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:bg-indigo-600/10 group-hover:border-indigo-500/20 transition-colors">
                  {cat.icon}
                </div>
                <h3 className="text-md font-bold text-white">{cat.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{cat.desc}</p>
                <Link to="/services" className="inline-flex items-center space-x-1 text-xs text-indigo-400 font-bold hover:text-indigo-300 pt-2">
                  <span>Explore plans</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* OUR PACKAGING / PRICING OPTIONS */}
        <div className="space-y-12 mb-20">
          {/* Page title */}
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Packaging</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">Structured, Predictable Investment Plans</h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              We provide transparent development scopes. Choose a model that matches your current workflow scale, or contact us to build a completely bespoke quote.
            </p>
          </div>

          {/* Tab filters */}
          <div className="flex items-center justify-center space-x-2 bg-slate-900/30 border border-slate-900 rounded-2xl p-2 max-w-md mx-auto mb-8 backdrop-blur-sm shadow-xl">
            <button
              onClick={() => setActiveTab('websites')}
              className={`w-full text-center py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase transition-all ${
                activeTab === 'websites' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Websites
            </button>
            <button
              onClick={() => setActiveTab('android')}
              className={`w-full text-center py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase transition-all ${
                activeTab === 'android' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Android
            </button>
            <button
              onClick={() => setActiveTab('software')}
              className={`w-full text-center py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase transition-all ${
                activeTab === 'software' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Software
            </button>
          </div>

          {/* Dynamic Packaging views */}
          {activeTab === 'websites' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {websitePackages.map((pkg, i) => (
                <div
                  key={i}
                  className={`bg-slate-950 border rounded-2xl p-6 flex flex-col justify-between relative shadow-xl transition-all duration-300 hover:scale-[1.01] ${
                    pkg.popular
                      ? 'border-indigo-500 shadow-indigo-500/5 bg-gradient-to-t from-slate-950 to-indigo-950/20'
                      : 'border-slate-900'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute top-4 right-4 bg-indigo-600 text-[8px] font-extrabold text-white px-2 py-0.5 rounded uppercase tracking-wider shadow-md">
                      Most Popular
                    </span>
                  )}
                  
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-300 block">{pkg.name}</span>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl sm:text-3xl font-black text-white">{formatPrice(pkg.priceUSD)}</span>
                        <span className="text-[9px] text-slate-500 uppercase font-bold">One-time</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed pt-0.5">{pkg.sub}</p>
                    </div>

                    <ul className="space-y-2.5 border-t border-slate-900 pt-4">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-[11px] text-slate-400">
                          <div className="p-0.5 bg-indigo-950 text-indigo-400 rounded mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => handlePlanSelect('Website Development', pkg.name)}
                      className={`w-full py-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center space-x-1 ${
                        pkg.popular
                          ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                      }`}
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'android' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {androidPackages.map((pkg, i) => (
                <div
                  key={i}
                  className={`bg-slate-950 border rounded-2xl p-6 flex flex-col justify-between relative shadow-xl transition-all duration-300 hover:scale-[1.01] ${
                    pkg.popular
                      ? 'border-indigo-500 shadow-indigo-500/5 bg-gradient-to-t from-slate-950 to-indigo-950/20'
                      : 'border-slate-900'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute top-4 right-4 bg-indigo-600 text-[8px] font-extrabold text-white px-2 py-0.5 rounded uppercase tracking-wider shadow-md">
                      Most Popular
                    </span>
                  )}
                  
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-300 block">{pkg.name}</span>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl sm:text-3xl font-black text-white">{formatPrice(pkg.priceUSD)}</span>
                        <span className="text-[9px] text-slate-500 uppercase font-bold">One-time</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed pt-0.5">{pkg.sub}</p>
                    </div>

                    <ul className="space-y-2.5 border-t border-slate-900 pt-4">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-[11px] text-slate-400">
                          <div className="p-0.5 bg-indigo-950 text-indigo-400 rounded mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => handlePlanSelect('Android Development', pkg.name)}
                      className={`w-full py-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center space-x-1 ${
                        pkg.popular
                          ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                      }`}
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'software' && (
            <div className="max-w-4xl mx-auto bg-slate-950 border border-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-84 h-84 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="p-2 bg-indigo-950/40 border border-indigo-900 text-indigo-400 rounded-xl w-fit">
                    <Quote className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-black">Bespoke Custom Software Architecture</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                    Enterprise dashboards, offline transport grids, specific API translation adaptors, and specialized LLM multi-agents do not always fit preloaded pricing cards.
                  </p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    We formulate custom scoping documents mapping your exact API endpoints and payload counts, guaranteeing a secure relational build.
                  </p>
                </div>

                <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-3">
                  <span className="text-[9px] font-bold text-indigo-400 tracking-wider uppercase block">Corporate Consulting</span>
                  <div className="space-y-1">
                    <span className="text-sm font-bold text-white block">Custom Scopes Starting from {formatPrice(2999)}</span>
                    <p className="text-[11px] text-slate-400">Includes database architecture, wireframing prototyping, testing schedules, and deployment checklists.</p>
                  </div>
                  <button
                    onClick={() => navigate('/contact?subject=Bespoke Custom Software Scoping')}
                    className="w-full text-center py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-xl shadow-lg transition-all"
                  >
                    Request Bespoke Quote
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
