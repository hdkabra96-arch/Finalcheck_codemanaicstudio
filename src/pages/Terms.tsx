/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function Terms() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6">
        
        <h1 className="text-2xl sm:text-3xl font-black">Terms of Service</h1>
        <p className="text-xs text-slate-500 font-mono">Last Updated: July 14, 2026</p>

        <div className="prose prose-invert prose-sm text-slate-400 space-y-4 leading-relaxed">
          <p>
            By accessing or contracting services from Codemanaic Studio, you agree to be bound by these Terms of Service. Please read them carefully before initializing project scopes.
          </p>

          <h2 className="text-md font-bold text-white pt-4">1. Scope of Engagement</h2>
          <p>
            All website developments, Android app creations, custom software designs, and chatbot setups are defined in a formal milestone document. Any adjustments, visual expansions, or un-scoped API additions will require a separate written quote.
          </p>

          <h2 className="text-md font-bold text-white pt-4">2. Intellectual Property & Code Ownership</h2>
          <p>
            Upon receipt of your final milestone payment, we transfer full code ownership, database schemas, graphics, and technical assets to you. All preparatory drafts, design research, and modular core frameworks remain property of Codemanaic Studio unless explicitly signed over.
          </p>

          <h2 className="text-md font-bold text-white pt-4">3. Customer Obligations</h2>
          <p>
            Customers must provide accurate contact information, SMTP details, API credentials, or visual branding files required to execute the services on time. Delays in parameters provisioning will result in project milestone timeline expansions.
          </p>
        </div>

      </div>
    </div>
  );
}
