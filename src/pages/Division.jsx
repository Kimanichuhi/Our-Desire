import React from 'react';
import { Building2, Car, ArrowRight, MessageSquare } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/content.js';
import { SERVICE_CATEGORIES } from '../config/services.js';
import PageLink from '../components/PageLink.jsx';
import ServiceDirectory from '../components/ServiceDirectory.jsx';

// divisionKey: 'building' | 'automotive'
export default function Division({ divisionKey }) {
  const isBuilding = divisionKey === 'building';

  const config = isBuilding
    ? {
        badge: 'DIVISION ONE • BUILDING & PROPERTY',
        headline: 'BUILDING POSSIBILITIES. CREATING VALUE.',
        divisionName: 'Building & Property',
        intro:
          'At OUR DESIRE LTD, our Building & Property division represents our commitment to quality, professionalism and solutions that support the built environment.',
        heroImg: MEDIA_ASSETS.buildingHero,
        secondaryImg: MEDIA_ASSETS.buildingSecondary,
        categories: SERVICE_CATEGORIES.building,
        Icon: Building2
      }
    : {
        badge: 'DIVISION TWO • AUTOMOTIVE SOLUTIONS',
        headline: 'DRIVING QUALITY. DELIVERING RELIABILITY.',
        divisionName: 'Automotive Solutions',
        intro:
          'Our Automotive division reflects our commitment to providing reliable, customer-focused solutions within the automotive sector.',
        heroImg: MEDIA_ASSETS.automotiveHero,
        secondaryImg: MEDIA_ASSETS.automotiveSecondary,
        categories: SERVICE_CATEGORIES.automotive,
        Icon: Car
      };

  const DivisionIcon = config.Icon;

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative bg-[#102D63] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#F5B51B] text-xs font-bold uppercase tracking-widest">
                <DivisionIcon className="w-4 h-4" />
                <span>{config.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold leading-tight">{config.headline}</h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed">{config.intro}</p>

              {/* Individual Enquiry & Quotation Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <PageLink
                  page="quote"
                  quote={{ division: config.divisionName }}
                  className="text-center inline-flex items-center justify-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-lg transition-all"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </PageLink>

                <PageLink
                  page="contact"
                  className="text-center inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5B51B] text-[#102D63] font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Make a Division Enquiry</span>
                </PageLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={config.heroImg}
                  alt={config.divisionName}
                  className="w-full h-64 sm:h-80 object-cover rounded-2xl border-2 border-white/20 shadow-xl"
                />
                <img
                  src={config.secondaryImg}
                  alt={`${config.divisionName} Environment`}
                  className="w-full h-64 sm:h-80 object-cover rounded-2xl border-2 border-white/20 shadow-xl mt-6"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Division Scope Categories */}
      <section className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
              STRUCTURED SCOPE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102D63] mt-1">
              {config.divisionName} Offering Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.categories.map((cat, idx) => (
              <div
                key={cat}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-[#102D63] text-[#F5B51B] font-bold text-xs flex items-center justify-center shrink-0">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#102D63]">{cat}</h3>
                  <p className="text-xs text-gray-500 mt-1">{config.divisionName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDirectory divisionFilter={divisionKey} />
        </div>
      </section>
    </div>
  );
}
