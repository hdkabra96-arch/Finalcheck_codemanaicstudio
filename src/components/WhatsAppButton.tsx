/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MessageSquareCode } from 'lucide-react';
import { dbService } from '../services/db';

export default function WhatsAppButton() {
  const [phone, setPhone] = useState('14158904131');

  useEffect(() => {
    dbService.getSettings().then((s) => {
      if (s.whatsapp) {
        setPhone(s.whatsapp.replace(/\D/g, ''));
      }
    });
  }, []);

  const whatsappUrl = `https://wa.me/${phone}?text=Hello%20Codemanaic%20Studio!%20I%20would%20like%20to%20enquire%20about%20your%20services.`;

  return (
    <a
      id="floating-whatsapp-btn"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageSquareCode className="w-7 h-7" />
      <span className="absolute right-16 bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-slate-800 backdrop-blur-sm shadow-xl">
        Chat with us on WhatsApp
      </span>
      <span className="absolute inset-0 rounded-full bg-emerald-500 -z-10 animate-ping opacity-25"></span>
    </a>
  );
}
