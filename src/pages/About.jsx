import React from 'react';
import { Target, Eye } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';
import { CORE_VALUES, MEDIA_ASSETS } from '../config/content.js';
import PageLink from '../components/PageLink.jsx';

export default function About() {
  return (
    <div className="bg-white">
      {/* Page Banner */}
      <section className="bg-[#102D63] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
            CORPORATE PROFILE
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">About OUR DESIRE LTD</h1>
          <p className="text-white/85 max-w-2xl mt-4 text-base sm:text-lg">
            {COMPANY_CONFIG.slogan} — Delivering dependable multi-sector value across Kenya.
          </p>
        </div>
      </section>

      {/* Who We Are & Company Philosophy */}
      <section className="py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
                  WHO WE ARE
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#102D63] mt-1">
                  Established for Dependable Multi-Sector Execution
                </h2>
              </div>

              <div className="space-y-4 text-gray-700 text-base leading-relaxed">
                <p>
                  OUR DESIRE LTD is a Kenyan multi-sector company committed to providing
                  quality-driven solutions in Building &amp; Property and Automotive Solutions.
                </p>
                <p>
                  Built on the principles of integrity, professionalism, reliability and customer
                  satisfaction, our company seeks to create lasting value for individuals and
                  corporate clients.
                </p>
                <p>
                  We believe that every vision deserves commitment, every customer deserves
                  excellence and every business relationship should be built on trust.
                </p>
                <p>
                  Our aspiration is to establish OUR DESIRE LTD as a respected and dependable brand
                  through continuous improvement, innovation and responsible business practices.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gray-50 border-l-4 border-[#F5B51B] space-y-2">
                <h3 className="text-lg font-bold text-[#102D63]">Our Company Philosophy</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Every client engagement begins with attentive listening and disciplined planning.
                  Whether serving an individual customer or a corporate organization, we focus on
                  honest advice, ethical conduct, and consistent quality from initial consultation
                  through completion.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <img
                  src={MEDIA_ASSETS.corporateAbout}
                  alt="OUR DESIRE LTD Corporate Operations"
                  className="w-full h-72 object-cover"
                />
                <div className="p-6 bg-[#102D63] text-white space-y-3">
                  <h3 className="text-lg font-bold text-[#F5B51B]">Our Corporate Commitment</h3>
                  <p className="text-sm text-white/90 leading-relaxed">
                    We stand behind our official slogan—
                    <strong>YOUR VISION, OUR COMMITMENT.</strong>
                    —by treating every client requirement with urgency, transparency, and respect.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <PageLink
                      page="building"
                      className="text-center text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
                    >
                      Building &amp; Property
                    </PageLink>
                    <PageLink
                      page="automotive"
                      className="text-center text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
                    >
                      Automotive Solutions
                    </PageLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#102D63] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E20D16]">
              <Eye className="w-5 h-5" />
              <span>Our Vision</span>
            </div>
            <p className="text-lg font-semibold text-[#102D63] leading-relaxed">
              &ldquo;To become a leading and trusted multi-sector company in Kenya and beyond,
              recognised for excellence in building and property solutions, automotive services,
              innovation and sustainable business growth.&rdquo;
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#E20D16] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E20D16]">
              <Target className="w-5 h-5" />
              <span>Our Mission</span>
            </div>
            <p className="text-lg font-semibold text-[#102D63] leading-relaxed">
              &ldquo;To deliver reliable, quality-driven and customer-focused building, property and
              automotive solutions through professionalism, integrity, innovation and a commitment
              to exceeding customer expectations.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
              WHAT WE STAND FOR
            </span>
            <h2 className="text-3xl font-bold text-[#102D63] mt-1">Our Seven Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-6 rounded-xl border border-gray-200 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#E20D16]">{v.number}</span>
                    <Icon className="w-5 h-5 text-[#102D63]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#102D63]">{v.title}</h3>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
