import React from 'react';
import { Building2, Car, ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../config/services.js';
import PageLink from '../components/PageLink.jsx';
import ServiceDirectory from '../components/ServiceDirectory.jsx';

export default function Services() {
  return (
    <div className="bg-white">
      <section className="bg-[#102D63] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
            MULTI-SECTOR SOLUTIONS
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Our Services &amp; Divisions</h1>
          <p className="text-white/85 max-w-2xl mt-4 text-base sm:text-lg">
            Explore our two core divisions—Building &amp; Property and Automotive Solutions—and
            browse our offerings.
          </p>
        </div>
      </section>

      {/* Equal Division Cards */}
      <section className="py-14 border-b border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E20D16]">
                  Division One
                </span>
                <h2 className="text-xl font-bold text-[#102D63]">Building &amp; Property</h2>
              </div>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              At OUR DESIRE LTD, our Building &amp; Property division represents our commitment to
              quality, professionalism and solutions that support the built environment.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SERVICE_CATEGORIES.building.map((c) => (
                <span
                  key={c}
                  className="text-xs bg-gray-100 text-[#102D63] font-semibold px-3 py-1 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <PageLink
                page="building"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102D63] hover:text-[#E20D16]"
              >
                <span>Open Building &amp; Property Division</span>
                <ArrowRight className="w-4 h-4" />
              </PageLink>
            </div>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E20D16]">
                  Division Two
                </span>
                <h2 className="text-xl font-bold text-[#102D63]">Automotive Solutions</h2>
              </div>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Our Automotive division reflects our commitment to providing reliable,
              customer-focused solutions within the automotive sector.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SERVICE_CATEGORIES.automotive.map((c) => (
                <span
                  key={c}
                  className="text-xs bg-gray-100 text-[#102D63] font-semibold px-3 py-1 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <PageLink
                page="automotive"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102D63] hover:text-[#E20D16]"
              >
                <span>Open Automotive Solutions Division</span>
                <ArrowRight className="w-4 h-4" />
              </PageLink>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDirectory divisionFilter="all" />
        </div>
      </section>
    </div>
  );
}
