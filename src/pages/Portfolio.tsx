/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ExternalLink, Github, Sparkles, Filter, ShieldAlert } from 'lucide-react';
import { dbService, PortfolioItem } from '../services/db';

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamQuery = searchParams.get('search') || '';

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Website' | 'Android' | 'Software' | 'AI'>('All');
  const [searchQuery, setSearchQuery] = useState(searchParamQuery);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const data = await dbService.getPortfolio();
        setPortfolio(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  useEffect(() => {
    const q = searchParams.get('search') || '';
    setSearchQuery(q);
    if (q) {
      setActiveFilter('All');
    }
  }, [searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const filters: ('All' | 'Website' | 'Android' | 'Software' | 'AI')[] = ['All', 'Website', 'Android', 'Software', 'AI'];

  const filteredPortfolio = portfolio.filter((item) => {
    const matchesFilter = activeFilter === 'All' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Background radial effects */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page title */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Creations</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Showcase of High-Performance Builds</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Examine our historical engineering deliveries, ranging from clean responsive React webs to fully compiled Kotlin Android apps and AI content engines.
          </p>
        </div>

        {/* Filter Toolbar controls */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 sm:p-5 mb-12 max-w-5xl mx-auto backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Filter button list */}
          <div className="flex items-center space-x-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1.5 hidden sm:block" />
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => {
                  setActiveFilter(f);
                  // clear search if we switch to a specific category filter manually
                  if (f !== 'All') {
                    setSearchParams({});
                    setSearchQuery('');
                  }
                }}
                className={`px-3.5 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold tracking-wide uppercase transition-all shrink-0 ${
                  activeFilter === f
                    ? 'bg-indigo-600 text-white border border-indigo-500'
                    : 'bg-slate-950 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by name or tech stack..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
          </div>

        </div>

        {/* Dynamic Display Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-3">
            <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
            <span className="text-xs text-slate-500 font-mono tracking-wider">Loading project grid...</span>
          </div>
        ) : (
          <div>
            {filteredPortfolio.length === 0 ? (
              <div className="text-center py-16 bg-slate-950 border border-slate-900 rounded-2xl max-w-md mx-auto">
                <ShieldAlert className="w-10 h-10 text-slate-600 mx-auto mb-3 animate-pulse" />
                <span className="text-sm font-bold text-slate-400 block">No projects found</span>
                <p className="text-xs text-slate-500 mt-1">Refining search query parameters might produce better matches.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {filteredPortfolio.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden hover:border-indigo-500/20 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 group flex flex-col justify-between"
                  >
                    
                    {/* Visual Card Image */}
                    <div className="relative h-60 overflow-hidden bg-slate-900">
                      <img
                        src={item.image_urls[0] || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                      
                      {/* Category Pill tag */}
                      <div className="absolute top-4 left-4 bg-slate-950/90 border border-slate-800 text-[9px] font-bold text-indigo-400 uppercase tracking-widest px-2.5 py-1 rounded-md">
                        {item.category}
                      </div>

                      {item.featured && (
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-[9px] font-extrabold text-white uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center space-x-1 shadow-lg">
                          <Sparkles className="w-3 h-3" />
                          <span>Featured Build</span>
                        </div>
                      )}
                    </div>

                    {/* Content text */}
                    <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-indigo-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Tech stack badges */}
                      <div className="space-y-3">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Core Architecture</span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md text-[10px] font-mono text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer external links */}
                    <div className="border-t border-slate-900 p-4 bg-slate-950/50 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {item.live_url && (
                          <a
                            href={item.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1.5 text-xs text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {item.github_url && (
                          <a
                            href={item.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1.5 text-xs text-slate-400 font-bold hover:text-slate-200 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Source Code</span>
                          </a>
                        )}
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono">ID: {item.slug}</span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
