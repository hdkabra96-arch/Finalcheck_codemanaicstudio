/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the standard turnaround time for a custom responsive website?',
      a: 'A basic landing page takes about 1-2 weeks. Standard corporate sites with 5-6 pages take 3-4 weeks. Enterprise full-stack systems requiring Supabase authentication integration, relational schemas, or D3 dashboards typically span 6-12 weeks depending on specific deliverables.'
    },
    {
      q: 'Do I get complete ownership of the source code?',
      a: 'Yes, absolutely. Upon completion of your final payment milestone, all intellectual property rights, compiled source files, CSS style sets, and structural database schema layouts are fully transferred to you. We set up direct GitHub repositories under your name.'
    },
    {
      q: 'What technological frameworks do you use for mobile applications?',
      a: 'We specialize in native Android development using Kotlin and Jetpack Compose for high-performance builds. For cross-platform apps targeting both Android and iOS concurrently, we build using Flutter with a single shared code compiler.'
    },
    {
      q: 'Can we connect external APIs, CRMs, or Stripe checkouts?',
      a: 'Yes. Our engineers are highly experienced in designing secure JSON/XML middleware, handling OAuth2 authentications, setting up real-time webhooks, and integrating payment platforms like Stripe, PayPal, or specialized logistical tracking software.'
    },
    {
      q: 'Do you offer monthly maintenance and system support packages?',
      a: 'We offer flexible retainer options starting at $99/month. This covers 24/7 technical crash monitoring, regular NPM package version security updates, continuous database backups, and dedicated hours for making minor visual edits or content changes.'
    },
    {
      q: 'What is your refund policy if project scopes are adjusted?',
      a: 'We structure our contracts with clear milestone gates. If you decide to halt development or adjust your project parameters, you only pay for completed and approved milestone deliverables. Uncommenced milestone funds are fully refundable as detailed in our Terms.'
    }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Background visual accents */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page titles */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 pt-6">
          <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Clarifications</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Frequently Asked Specifications</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Examine our standard operational policies, technological frameworks, source code licenses, and contract pricing structures.
          </p>
        </div>

        {/* Accordions layout */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg"
              >
                
                {/* Trigger Row */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-slate-900/30 transition-colors"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <div className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-indigo-400 shrink-0">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-white leading-snug">{faq.q}</span>
                  </div>
                  <div>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {/* Collapsible Content pane */}
                {isOpen && (
                  <div className="p-6 pt-0 border-t border-slate-900/60 bg-slate-950/40 text-xs sm:text-sm text-slate-400 leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
