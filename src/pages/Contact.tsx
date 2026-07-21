/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageSquareCode, CheckCircle2, Send, ShieldAlert, Sparkles } from 'lucide-react';
import { dbService } from '../services/db';

export default function Contact() {
  const [searchParams] = useSearchParams();

  // Field states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Load preset subject & messages if passed as query params (e.g. from Pricing or Services)
  useEffect(() => {
    const presetSub = searchParams.get('subject');
    const presetMsg = searchParams.get('message');
    if (presetSub) setSubject(presetSub);
    if (presetMsg) setMessage(presetMsg);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) return;

    setFormStatus('submitting');
    try {
      await dbService.createEnquiry({
        name,
        email,
        phone,
        subject,
        message
      });
      setFormStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setFormStatus('error');
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Visual glowing blurs */}
      <div className="absolute top-1/4 -left-12 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Titles */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Connect With Us</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Acquire An Architectural Assessment</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Submit your structural, mobile, or automation ideas. Our development engineers will analyze your parameters and formulate a comprehensive scoping response.
          </p>
        </div>

        {/* Content Layout: Form vs Contacts Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          
          {/* Left Column: Form Card */}
          <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-[60px] pointer-events-none"></div>
            
            {formStatus === 'success' ? (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-900 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-white">Message Dispatched!</h3>
                <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                  Thank you. Your consultation enquiry has been stored securely in our database. An engineering coordinator has been assigned and will reach out to you within 24 hours.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="px-5 py-2.5 bg-slate-900 border border-slate-850 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4.5">
                <div className="text-center sm:text-left space-y-1 pb-3 border-b border-slate-900 mb-2">
                  <span className="text-[9px] font-bold text-indigo-400 tracking-widest uppercase block">ENQUIRY DISPATCHER</span>
                  <h3 className="text-sm font-bold text-white">Fill Out Your Specifications</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Your Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Subject</label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Website build / Custom SaaS"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Message & Requirements</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide details about your project timelines, budget limits, target platforms, or required databases..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>

                {formStatus === 'error' && (
                  <div className="p-3 bg-rose-950/40 border border-rose-900 text-rose-300 text-xs rounded-lg text-center font-semibold flex items-center justify-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Failed to register database entry. Please retry.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-750 text-white rounded-xl text-xs font-extrabold transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{formStatus === 'submitting' ? 'Dispatched Entry...' : 'Send Message'}</span>
                </button>

              </form>
            )}

          </div>

          {/* Right Column: Contacts Info */}
          <div className="space-y-8 flex flex-col justify-between">
            
            {/* Contacts list */}
            <div className="bg-slate-900/30 border border-slate-900 p-8 rounded-3xl space-y-6 shadow-xl relative">
              <span className="text-[10px] font-bold text-indigo-400 tracking-wider block uppercase">HEADQUARTERS</span>
              
              <div className="space-y-5">
                
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-blue-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Physical Address</h4>
                    <p className="text-xs text-slate-400 mt-1">404 Technologia Way, Suite 100, Silicon Valley, CA</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Electronic Mail</h4>
                    <p className="text-xs text-slate-400 mt-1">contact@codemanaic.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-purple-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Support Hotline</h4>
                    <p className="text-xs text-slate-400 mt-1">+1 (415) 890-4131</p>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp connector button */}
              <div className="pt-4 border-t border-slate-900">
                <a
                  href="https://wa.me/14158904131?text=Hello%20Codemanaic%20Studio!%20I%20would%20like%20to%20enquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 hover:text-emerald-300 text-xs font-bold transition-all"
                >
                  <MessageSquareCode className="w-4 h-4" />
                  <span>Connect Instantly via WhatsApp</span>
                </a>
              </div>

            </div>

            {/* EMBEDDED MAP VIEW (Stunning visual mock map or placeholder styled gracefully) */}
            <div className="bg-slate-950 border border-slate-900 rounded-3xl overflow-hidden h-56 shadow-2xl relative">
              <iframe
                title="Codemanaic HQ Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.625902196614!2d-122.08385112423455!3d37.42206557207185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425da8f9%3A0x2a2491176b90d2e8!2sGoogleplex!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
