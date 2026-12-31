import React from 'react';
import { COMPANY_CONFIG } from '../config/company.js';
import { WHY_CHOOSE_PILLARS } from '../config/content.js';
import PageLink from '../components/PageLink.jsx';

export default function WhyChooseUs() {
  return (
    <div className="bg-white">
      <section className="bg-[#102D63] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
            THE OUR DESIRE LTD ADVANTAGE
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Why Choose OUR DESIRE LTD</h1>
          <p className="text-white/85 max-w-2xl mt-4 text-base sm:text-lg">
            Seven foundational commitments that define how we serve individual customers,
            businesses, and corporate clients.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-8 rounded-2xl bg-gray-50 border border-gray-200 hover:border-[#102D63] transition-all space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-[#E20D16] tracking-widest">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#102D63]">{pillar.title}</h2>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 p-8 sm:p-10 rounded-2xl bg-[#102D63] text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
                {COMPANY_CONFIG.slogan}
              </p>
              <h3 className="text-2xl font-bold mt-1">
                Experience a Customer-First Corporate Partnership
              </h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <PageLink
                page="quote"
                className="text-center bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors"
              >
                Request a Quote
              </PageLink>
              <PageLink
                page="contact"
                className="text-center bg-white hover:bg-[#F5B51B] text-[#102D63] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors"
              >
                Contact Our Team
              </PageLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
