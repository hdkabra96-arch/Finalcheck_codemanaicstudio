/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6">
        
        <h1 className="text-2xl sm:text-3xl font-black">Privacy Policy</h1>
        <p className="text-xs text-slate-500 font-mono">Effective Date: July 14, 2026</p>

        <div className="prose prose-invert prose-sm text-slate-400 space-y-4 leading-relaxed">
          <p>
            At Codemanaic Studio, we prioritize the confidentiality and integrity of your corporate and personal parameters. This Privacy Policy documents how we aggregate, store, and proxy data when you interact with our public frameworks, services, or dashboards.
          </p>

          <h2 className="text-md font-bold text-white pt-4">1. Data Aggregation</h2>
          <p>
            We only collect standard information you explicitly provide when submitting consultation enquiry forms, subscribing to newsletters, or registering for our training academy. This includes your Name, Email, Phone, company specifications, and required databases.
          </p>

          <h2 className="text-md font-bold text-white pt-4">2. Cookies & Local Cache</h2>
          <p>
            Our web applications utilize standard client-side storage mechanisms (such as cookies and LocalStorage) to persist session parameters, global preferences, and search history, maximizing page load speeds.
          </p>

          <h2 className="text-md font-bold text-white pt-4">3. Security Defenses</h2>
          <p>
            We implement industry-standard cryptographic layers, rate-limiting handlers, and database row configurations to protect your parameters against unauthorized accesses, leaks, or alterations.
          </p>

          <h2 className="text-md font-bold text-white pt-4">4. Third-Party API Proxying</h2>
          <p>
            Your information is never sold to marketing agencies. Any external processing (e.g. Stripe checkout routing or Firebase Auth) is handled securely through encrypted gateway integrations.
          </p>
        </div>

      </div>
    </div>
  );
}
