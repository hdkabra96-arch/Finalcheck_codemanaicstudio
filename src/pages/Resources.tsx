/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Download, FileText, Layout, FolderArchive, HelpCircle, FileCheck, Search, SlidersHorizontal } from 'lucide-react';
import { dbService, DownloadableResource } from '../services/db';

export default function Resources() {
  const [resources, setResources] = useState<DownloadableResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'PDF' | 'ZIP' | 'Template'>('All');

  // Download simulation trigger state
  const [simDownload, setSimDownload] = useState<DownloadableResource | null>(null);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await dbService.getResources();
        setResources(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  const handleDownloadTrigger = async (res: DownloadableResource) => {
    setSimDownload(res);
    try {
      await dbService.incrementDownloadCount(res.id);
      // Update local state count
      setResources(resources.map(r => r.id === res.id ? { ...r, download_count: r.download_count + 1 } : r));
    } catch (err) {
      console.error(err);
    }
    // Auto clear download simulator after 3 seconds
    setTimeout(() => {
      setSimDownload(null);
    }, 3000);
  };

  const getIcon = (type: DownloadableResource['file_type']) => {
    switch (type) {
      case 'PDF':
        return <FileText className="w-5 h-5 text-red-400" />;
      case 'ZIP':
        return <FolderArchive className="w-5 h-5 text-yellow-400" />;
      case 'Template':
        return <Layout className="w-5 h-5 text-blue-400" />;
      default:
        return <FileCheck className="w-5 h-5 text-emerald-400" />;
    }
  };

  const filteredResources = resources.filter((res) => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || res.file_type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Background vector accents */}
      <div className="absolute top-1/4 -left-12 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page titles */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Downloads</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Free Academic Resources & Boilerplates</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Acquire fully documented cheat sheets, figma templates, and node server boilerplates. Download directly, zero paywall registration barriers.
          </p>
        </div>

        {/* Toolbar controls */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 sm:p-5 mb-10 max-w-5xl mx-auto backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-1 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 md:pb-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1.5 hidden sm:block" />
            {(['All', 'PDF', 'ZIP', 'Template'] as const).map((filt) => (
              <button
                key={filt}
                onClick={() => setSelectedFilter(filt)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wide uppercase transition-all shrink-0 ${
                  selectedFilter === filt
                    ? 'bg-indigo-600 text-white border border-indigo-500'
                    : 'bg-slate-950 border border-slate-850 hover:border-slate-850 text-slate-400 hover:text-white'
                }`}
              >
                {filt}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white"
            />
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
          </div>

        </div>

        {/* Resource listing Cards list */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
            <span className="text-xs text-slate-500 font-mono">Syncing file system...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
            {filteredResources.map((res) => (
              <div
                key={res.id}
                className="bg-slate-950 border border-slate-900 rounded-2xl p-6 hover:border-indigo-500/20 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                
                <div className="space-y-4">
                  
                  {/* File type header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-900">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 group-hover:bg-indigo-600/10 transition-colors">
                        {getIcon(res.file_type)}
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">{res.file_type} File</span>
                    </div>
                    <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 border border-indigo-500/10 px-2 py-0.5 rounded uppercase tracking-wider">
                      {res.category}
                    </span>
                  </div>

                  {/* Body text */}
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {res.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {res.description}
                    </p>
                  </div>

                </div>

                {/* Footer downloads stats */}
                <div className="pt-5 flex items-center justify-between">
                  <div className="text-[10px] font-bold text-slate-500">
                    <span>{res.download_count || 0} Downloads</span>
                  </div>
                  <button
                    onClick={() => handleDownloadTrigger(res)}
                    className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg hover:shadow-indigo-600/20 hover:scale-103 transition-all cursor-pointer"
                    title="Download asset"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* SIMULATED DOWNLOAD TRIGGER DIALOG OVERLAY */}
        {simDownload && (
          <div className="fixed bottom-6 left-6 z-50 bg-slate-950 border border-indigo-500/30 p-4.5 rounded-2xl shadow-2xl backdrop-blur-xl w-80 animate-slide-up flex items-center space-x-3.5">
            <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin shrink-0"></div>
            <div className="min-w-0">
              <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest block">DOWNLOADING FILE</span>
              <h4 className="text-xs font-bold text-white truncate">{simDownload.title}</h4>
              <p className="text-[9px] text-slate-500">Compiling asset archive packages...</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
