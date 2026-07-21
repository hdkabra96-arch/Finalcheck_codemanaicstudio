/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function RefundPolicy() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6">
        
        <h1 className="text-2xl sm:text-3xl font-black">Refund Policy</h1>
        <p className="text-xs text-slate-500 font-mono">Last Updated: July 14, 2026</p>

        <div className="prose prose-invert prose-sm text-slate-400 space-y-4 leading-relaxed">
          <p>
            We appreciate your investment in Codemanaic Studio. To ensure mutual clarity, we maintain a transparent refund schedule linked directly to active development milestone stages.
          </p>

          <h2 className="text-md font-bold text-white pt-4">1. Milestone Gates</h2>
          <p>
            When a project starts, we divide the budget into discrete milestone stages (e.g. Design Wireframes, Beta Frontend Development, Full Database Integration). Funds are allocated to milestones and are considered non-refundable once work on that specific milestone has commenced.
          </p>

          <h2 className="text-md font-bold text-white pt-4">2. Uncommenced Milestones</h2>
          <p>
            If you decide to cancel or pause development, you are entitled to a full 100% refund of any prepaid fees allocated to milestone gates that have not yet been started by our engineering team.
          </p>

          <h2 className="text-md font-bold text-white pt-4">3. Academy Course Enrollments</h2>
          <p>
            Our training academy courses carry a 7-day unconditional refund policy. If you are unsatisfied with the material, course slides, or notes during your first 7 days, you can request a full refund, which will be processed instantly.
          </p>
        </div>

      </div>
    </div>
  );
}
