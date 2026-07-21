/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Sparkles, SlidersHorizontal, Check, X, ShieldAlert, CheckCircle2, MessageSquare } from 'lucide-react';
import { dbService, Service } from '../services/db';
import { useCurrency } from '../services/currency';

export default function Services() {
  const { formatPrice } = useCurrency();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modal control states
  const [detailService, setDetailService] = useState<Service | null>(null);
  const [enquiryService, setEnquiryService] = useState<Service | null>(null);

  // Enquiry form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [enquiryStatus, setEnquiryStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await dbService.getServices();
        setServices(data);
        
        // Check if there is an explicit service slug query parameter
        const specSlug = searchParams.get('service');
        if (specSlug) {
          const match = data.find(s => s.slug === specSlug);
          if (match) setDetailService(match);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [searchParams]);

  // Extract unique categories
  const categories = ['All', ...Array.from(new Set(services.map(s => s.category || 'Other')))];

  // Filter logic
  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const isPubliclyActive = service.status === 'active';
    return matchesSearch && matchesCategory && isPubliclyActive;
  });

  const handleOpenEnquiry = (service: Service) => {
    setDetailService(null); // Close detail modal if open
    setEnquiryService(service);
    setMessage(`Hello Codemanaic Studio, I would like to submit an enquiry regarding your "${service.title}" package.`);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setEnquiryStatus('submitting');
    try {
      await dbService.createEnquiry({
        name,
        email,
        phone,
        subject: `Enquiry: ${enquiryService?.title || 'General'}`,
        message
      });
      setEnquiryStatus('success');
      // Clear fields
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setTimeout(() => {
        setEnquiryService(null);
        setEnquiryStatus('idle');
      }, 3500);
    } catch (err) {
      console.error(err);
      setEnquiryStatus('error');
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Visual background elements */}
      <div className="absolute top-1/4 -left-16 w-72 h-72 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-16 w-72 h-72 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Head */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Capabilities</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Pixel-Perfect Professional Services</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Choose from our fully operational suite of web engineering, native application development, workflow automation, and specialized local SEO marketing plans.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 sm:p-6 mb-12 max-w-5xl mx-auto backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Keyword Search */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
          </div>

          {/* Categories Horizontal Pills scrollable */}
          <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide uppercase transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white border border-indigo-500'
                    : 'bg-slate-950 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Loader Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
            <span className="text-xs text-slate-500 font-mono tracking-widest uppercase">Initializing modules...</span>
          </div>
        ) : (
          <div>
            {filteredServices.length === 0 ? (
              <div className="text-center py-16 bg-slate-950 border border-slate-900 rounded-2xl max-w-lg mx-auto">
                <ShieldAlert className="w-10 h-10 text-slate-600 mx-auto mb-3 animate-pulse" />
                <span className="text-sm font-bold text-slate-400 block">No services found</span>
                <p className="text-xs text-slate-500 mt-1">Adjust your search parameters or query keywords to retry.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {filteredServices.map((service) => (
                  <div
                    key={service.id}
                    className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between group"
                  >
                    
                    {/* Image Thumbnail */}
                    <div className="relative h-44 overflow-hidden bg-slate-900">
                      <img
                        src={service.image_url}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-[10px] font-bold text-indigo-400 uppercase tracking-widest px-2.5 py-1 rounded-md">
                        {service.category}
                      </div>
                    </div>

                    {/* Description Body */}
                    <div className="p-5 space-y-4 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-md font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-indigo-300 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                          {service.description}
                        </p>
                      </div>

                      {/* Display Starting Price */}
                      <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Starting From</span>
                        <span className="text-md font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                          {formatPrice(service.price_starting, 0, service.regional_prices)}
                        </span>
                      </div>
                    </div>

                    {/* Action buttons footer */}
                    <div className="border-t border-slate-900 p-4 grid grid-cols-2 gap-2 bg-slate-950/55">
                      <button
                        onClick={() => setDetailService(service)}
                        className="w-full text-center px-2 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold rounded-xl transition-colors"
                      >
                        Read More
                      </button>
                      <button
                        onClick={() => handleOpenEnquiry(service)}
                        className="w-full text-center px-2 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-md hover:shadow-indigo-600/10"
                      >
                        Enquiry
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 1. DETAIL / READ MORE OVERLAY MODAL */}
        {detailService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-slate-950 border border-slate-850 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative animate-scale-in">
              
              {/* Close pin */}
              <button
                onClick={() => setDetailService(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-56 relative bg-slate-900">
                <img
                  src={detailService.image_url}
                  alt={detailService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                <div className="absolute bottom-4 left-5">
                  <span className="text-[10px] font-bold text-indigo-400 tracking-wider uppercase px-2 py-1 bg-slate-950/90 rounded border border-slate-800 mb-2 inline-block">
                    {detailService.category}
                  </span>
                  <h3 className="text-xl font-black text-white">{detailService.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-5 max-h-[24rem] overflow-y-auto">
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {detailService.description}
                </p>

                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Core Deliverables</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {detailService.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-400">
                        <div className="p-0.5 bg-emerald-950/50 border border-emerald-900 text-emerald-400 rounded">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Pricing Model</span>
                    <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                      Starting from {formatPrice(detailService.price_starting, 0, detailService.regional_prices)}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenEnquiry(detailService)}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Enquire Now
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 2. ENQUIRY POPUP FORM OVERLAY MODAL */}
        {enquiryService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-slate-950 border border-slate-850 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative p-6 animate-scale-in space-y-4">
              
              {/* Close pin */}
              <button
                onClick={() => setEnquiryService(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-3 pb-3 border-b border-slate-900">
                <div className="p-2 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-xl">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-md font-bold text-white">Submit Service Enquiry</h3>
                  <p className="text-[10px] text-slate-400">Request details for <span className="text-indigo-400 font-bold">"{enquiryService.title}"</span></p>
                </div>
              </div>

              {enquiryStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-900 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-md font-bold text-white">Enquiry Received!</span>
                  <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                    Thank you. Your enquiry has been saved successfully in our systems. Our team will contact you back at your email within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Requirement / Notes</label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                      />
                    </div>
                  </div>

                  {enquiryStatus === 'error' && (
                    <div className="p-2.5 bg-rose-950/40 border border-rose-900 text-rose-300 text-xs rounded-lg text-center font-medium">
                      An error occurred saving your entry. Please try again.
                    </div>
                  )}

                  <div className="pt-2 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setEnquiryService(null)}
                      className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={enquiryStatus === 'submitting'}
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-750 text-white rounded-xl text-xs font-bold transition-colors shadow-lg"
                    >
                      {enquiryStatus === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
