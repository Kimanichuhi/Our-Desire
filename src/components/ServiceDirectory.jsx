import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { SERVICES } from '../config/services.js';
import PageLink from './PageLink.jsx';

// Lists the services in config/services.js for one division, or for 'all'.
export default function ServiceDirectory({ divisionFilter }) {
  const visibleServices =
    divisionFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.division === divisionFilter);

  return (
    <div className="space-y-8">
      <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-[#102D63]">Business Offerings Directory</h3>
        <p className="text-xs sm:text-sm text-gray-600">
          Browse our current offerings, or tell us what you need and we will prepare a quotation.
        </p>
      </div>

      {visibleServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-[#102D63] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                      item.division === 'building'
                        ? 'bg-[#102D63] text-white'
                        : 'bg-[#E20D16] text-white'
                    }`}
                  >
                    {item.division === 'building' ? 'Building & Property' : 'Automotive Solutions'}
                  </span>
                </div>

                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {item.category}
                </p>
                <h4 className="text-lg font-bold text-[#102D63] mt-1">{item.title}</h4>
                {item.description && (
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{item.description}</p>
                )}
              </div>

              <div className="pt-4 mt-5 border-t border-gray-100 flex items-center justify-between">
                <PageLink
                  page="quote"
                  quote={{
                    division:
                      item.division === 'building' ? 'Building & Property' : 'Automotive Solutions',
                    service: item.title
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-[#E20D16] hover:text-[#102D63] inline-flex items-center gap-1"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PageLink>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50/60 text-center max-w-2xl mx-auto space-y-3">
          <Info className="w-8 h-8 text-[#102D63] mx-auto" />
          <h4 className="text-lg font-bold text-[#102D63]">Tell Us What You Need</h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            Contact our team directly with your requirements and we will advise you on how we can
            help.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <PageLink
              page="quote"
              quote={{
                division:
                  divisionFilter === 'automotive'
                    ? 'Automotive Solutions'
                    : divisionFilter === 'building'
                      ? 'Building & Property'
                      : ''
              }}
              className="text-center inline-flex items-center gap-2 bg-[#E20D16] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg"
            >
              <span>Submit Direct Enquiry</span>
            </PageLink>
          </div>
        </div>
      )}
    </div>
  );
}
