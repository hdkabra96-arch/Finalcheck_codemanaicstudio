/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { dbService, Testimonial } from '../services/db';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await dbService.getTestimonials();
        setTestimonials(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Visual glowing backdrops */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page titles */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Reviews</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Trust From Global Operations Leaders</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            We are proud to collaborate with dynamic corporations and innovative startup founders. Read their genuine feedback on our engineering deliverability speeds.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center text-xs text-slate-500 py-16">
            No testimonials verified yet.
          </div>
        ) : (
          <div className="space-y-16 max-w-5xl mx-auto">
            
            {/* 1. HERO SLIDER CAROUSEL */}
            <div className="bg-slate-950 border border-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[22rem] bg-gradient-to-tr from-slate-950 via-slate-900/60 to-indigo-950/20">
              <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
              
              {/* Quote marks icon */}
              <div className="absolute top-8 right-8 p-3 bg-slate-900/60 border border-slate-800 text-slate-500 rounded-2xl">
                <Quote className="w-6 h-6" />
              </div>

              <div className="space-y-6">
                
                {/* Stars container */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: testimonials[activeIdx].rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review message text */}
                <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-medium max-w-3xl">
                  "{testimonials[activeIdx].review}"
                </p>

              </div>

              {/* User Profiling details footer */}
              <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <div className="flex items-center space-x-3 text-center sm:text-left">
                  <div className="w-11 h-11 rounded-full bg-slate-850 border border-indigo-500/30 overflow-hidden flex items-center justify-center font-bold text-xs">
                    {testimonials[activeIdx].photo_url ? (
                      <img src={testimonials[activeIdx].photo_url} alt={testimonials[activeIdx].name} className="w-full h-full object-cover" />
                    ) : (
                      testimonials[activeIdx].name.substring(0, 2).toUpperCase()
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">{testimonials[activeIdx].name}</h4>
                    <p className="text-[10px] text-slate-400">
                      {testimonials[activeIdx].designation && `${testimonials[activeIdx].designation}, `}
                      <span className="text-indigo-400 font-bold">{testimonials[activeIdx].company || 'Independent'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
                    {testimonials[activeIdx].country}
                  </span>
                  
                  {/* Slider controllers */}
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={handlePrev}
                      className="p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* 2. GRID LISTINGS */}
            <div className="space-y-6">
              <div className="text-center sm:text-left space-y-1 pb-4 border-b border-slate-900">
                <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">Extended Archive</span>
                <h3 className="text-md font-bold text-white">Full Verified Client Logs</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="bg-slate-950 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-lg hover:border-slate-800 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed italic">
                        "{t.review}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-900">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-850 flex items-center justify-center font-bold text-[10px] text-white">
                          {t.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white">{t.name}</h4>
                          <p className="text-[9px] text-slate-500">{t.company}</p>
                        </div>
                      </div>
                      <span className="text-[9px] text-slate-500 font-bold uppercase">{t.country}</span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
