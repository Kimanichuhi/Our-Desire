import React from 'react';
import { COMPANY_CONFIG } from '../config/company.js';
import PageLink from './PageLink.jsx';

// Shows the logo file set in config/company.js, or the company name until one is set.
export default function Logo({ variant = 'header' }) {
  const isFooter = variant === 'footer';

  return (
    <PageLink
      page="home"
      aria-label={`${COMPANY_CONFIG.name} home`}
      className="flex items-center gap-3 select-none w-fit"
    >
      {COMPANY_CONFIG.logo ? (
        <span
          className={`flex items-center justify-center rounded-lg overflow-hidden ${
            isFooter
              ? 'bg-white px-3 py-2 shadow-sm max-w-[210px]'
              : 'bg-white px-2 py-1 max-w-[190px] sm:max-w-[220px]'
          }`}
        >
          <img
            src={COMPANY_CONFIG.logo}
            alt={`${COMPANY_CONFIG.name} logo`}
            className="h-14 sm:h-16 w-auto max-w-full object-contain block"
          />
        </span>
      ) : (
        <span className={`leading-tight ${isFooter ? 'bg-white rounded-lg px-3 py-2' : ''}`}>
          <span className="block text-base sm:text-lg font-bold tracking-wider text-[#102D63]">
            {COMPANY_CONFIG.name}
          </span>
          {!isFooter && (
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#E20D16]">
              {COMPANY_CONFIG.slogan}
            </span>
          )}
        </span>
      )}
    </PageLink>
  );
}
