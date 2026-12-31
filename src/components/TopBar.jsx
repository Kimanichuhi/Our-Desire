import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';

export default function TopBar() {
  return (
    <div className="bg-[#102D63] text-white text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={`tel:${COMPANY_CONFIG.phones[0].raw}`}
            className="inline-flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5B51B]" />
            <span>{COMPANY_CONFIG.phones[0].display}</span>
          </a>
          <a
            href={`tel:${COMPANY_CONFIG.phones[1].raw}`}
            className="inline-flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5B51B]" />
            <span>{COMPANY_CONFIG.phones[1].display}</span>
          </a>
          <a
            href={`mailto:${COMPANY_CONFIG.email}`}
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors font-medium"
          >
            <Mail className="w-3.5 h-3.5 text-[#F5B51B]" />
            <span>{COMPANY_CONFIG.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-block text-white/80 tracking-wider uppercase font-semibold">
            {COMPANY_CONFIG.slogan}
          </span>
        </div>
      </div>
    </div>
  );
}
