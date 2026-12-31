import React from 'react';
import {
  Building2,
  Car,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Target,
  Eye
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';
import { CORE_VALUES, WHY_CHOOSE_PILLARS, MEDIA_ASSETS } from '../config/content.js';
import { SERVICE_CATEGORIES, SERVICES } from '../config/services.js';
import PageLink from '../components/PageLink.jsx';

export default function Home() {
  return (
    <div>
      {/* 1. HERO SECTION — BALANCED DUAL-DIVISION COMPOSITION */}
      <section className="relative bg-[#102D63] text-white overflow-hidden">
        {/* Subtle architectural grid overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#F5B51B] text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-[#E20D16]" />
                <span>OUR DESIRE LTD • KENYA</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                YOUR VISION, <span className="text-[#F5B51B] block sm:inline">OUR COMMITMENT.</span>
              </h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal max-w-xl">
                At OUR DESIRE LTD, we are committed to transforming ideas into value through
                reliable building, property and automotive solutions. We combine professionalism,
                quality and dedication to deliver solutions that meet the needs of individuals and
                corporate clients.
              </p>

              {/* Primary CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PageLink
                  page="services"
                  className="text-center inline-flex items-center justify-center gap-2.5 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-sm tracking-wider uppercase px-7 py-4 rounded-xl shadow-lg transition-all"
                >
                  <span>EXPLORE OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </PageLink>

                <PageLink
                  page="contact"
                  className="text-center inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F5B51B] text-[#102D63] font-bold text-sm tracking-wider uppercase px-7 py-4 rounded-xl shadow-lg transition-all"
                >
                  <span>CONTACT OUR TEAM</span>
                </PageLink>
              </div>

              {/* Equal Division Quick Pills */}
              <div className="pt-4 grid grid-cols-2 gap-3 max-w-md">
                <PageLink
                  page="building"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors"
                >
                  <Building2 className="w-5 h-5 text-[#F5B51B] shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Building &amp; Property
                  </span>
                </PageLink>
                <PageLink
                  page="automotive"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors"
                >
                  <Car className="w-5 h-5 text-[#F5B51B] shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Automotive Solutions
                  </span>
                </PageLink>
              </div>
            </div>

            {/* Right Visual Column: Strictly Equal Dual-Division Showcase */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Panel 1: Building & Property */}
                <PageLink
                  page="building"
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-white/5 border-2 border-white/15 hover:border-[#F5B51B] transition-all shadow-2xl flex flex-col"
                >
                  <div className="relative h-60 sm:h-72 overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.buildingHero}
                      alt="Modern architectural development representing Building & Property"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102D63] via-[#102D63]/30 to-transparent" />
                    <div className="absolute top-3 left-3 bg-[#102D63]/90 backdrop-blur-sm text-[#F5B51B] px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      Division 01
                    </div>
                  </div>
                  <div className="p-5 bg-[#0c224b] flex-grow flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-white tracking-wide">
                        Building &amp; Property
                      </h2>
                      <p className="text-xs text-white/80 mt-1 leading-relaxed">
                        Building possibilities and creating value across the built environment.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5B51B] group-hover:translate-x-1 transition-transform">
                      Explore Division <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </PageLink>

                {/* Panel 2: Automotive Solutions */}
                <PageLink
                  page="automotive"
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-white/5 border-2 border-white/15 hover:border-[#F5B51B] transition-all shadow-2xl flex flex-col"
                >
                  <div className="relative h-60 sm:h-72 overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.automotiveHero}
                      alt="Modern automobile representing Automotive Solutions"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102D63] via-[#102D63]/30 to-transparent" />
                    <div className="absolute top-3 left-3 bg-[#102D63]/90 backdrop-blur-sm text-[#F5B51B] px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5" />
                      Division 02
                    </div>
                  </div>
                  <div className="p-5 bg-[#0c224b] flex-grow flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-white tracking-wide">
                        Automotive Solutions
                      </h2>
                      <p className="text-xs text-white/80 mt-1 leading-relaxed">
                        Driving quality and delivering reliability within the automotive sector.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5B51B] group-hover:translate-x-1 transition-transform">
                      Explore Division <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </PageLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-200">
                <img
                  src={MEDIA_ASSETS.corporateAbout}
                  alt="OUR DESIRE LTD Corporate Environment"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="bg-[#102D63] text-white p-5 border-t-4 border-[#E20D16]">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
                    OUR CORPORATE COMMITMENT
                  </p>
                  <p className="text-sm mt-1 text-white/90">
                    Serving individual customers, businesses, and corporate clients across Kenya.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E20D16]">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102D63] leading-tight">
                A Multi-Sector Kenyan Enterprise Built on Trust &amp; Professionalism
              </h2>
              <p className="text-base text-gray-700 leading-relaxed">
                <strong>OUR DESIRE LTD</strong> is a Kenyan multi-sector company committed to
                providing quality-driven solutions in <strong>Building &amp; Property</strong> and{' '}
                <strong>Automotive Solutions</strong>.
              </p>
              <p className="text-base text-gray-700 leading-relaxed">
                Built on the principles of integrity, professionalism, reliability and customer
                satisfaction, our company seeks to create lasting value for individuals and
                corporate clients. We believe that every vision deserves commitment, every customer
                deserves excellence and every business relationship should be built on trust.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <PageLink
                  page="about"
                  className="text-center inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Read Full Company Profile</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </PageLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR TWO BUSINESS DIVISIONS (EQUAL REPRESENTATION) */}
      <section className="py-16 lg:py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
              CORE OPERATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102D63]">
              Our Two Business Divisions
            </h2>
            <p className="text-base text-gray-600">
              Balanced multi-sector capabilities structured to deliver dependable value for both
              individual and corporate clients.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Division One: Building & Property */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={MEDIA_ASSETS.buildingSecondary}
                  alt="Building & Property Division"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102D63] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="bg-[#F5B51B] text-[#102D63] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded">
                    Division One
                  </span>
                  <Building2 className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="p-7 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-[#102D63]">Building &amp; Property</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E20D16]">
                    BUILDING POSSIBILITIES. CREATING VALUE.
                  </p>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    At OUR DESIRE LTD, our Building &amp; Property division represents our
                    commitment to quality, professionalism and solutions that support the built
                    environment.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <PageLink
                    page="building"
                    className="text-center inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                  </PageLink>
                  <PageLink
                    page="quote"
                    quote={{ division: 'Building & Property' }}
                    className="text-center inline-flex items-center gap-2 border-2 border-[#102D63] text-[#102D63] hover:bg-[#102D63] hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
                  >
                    <span>Request Quote</span>
                  </PageLink>
                </div>
              </div>
            </div>

            {/* Division Two: Automotive Solutions */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={MEDIA_ASSETS.automotiveSecondary}
                  alt="Automotive Solutions Division"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102D63] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="bg-[#F5B51B] text-[#102D63] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded">
                    Division Two
                  </span>
                  <Car className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="p-7 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-[#102D63]">Automotive Solutions</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E20D16]">
                    DRIVING QUALITY. DELIVERING RELIABILITY.
                  </p>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    Our Automotive division reflects our commitment to providing reliable,
                    customer-focused solutions within the automotive sector.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <PageLink
                    page="automotive"
                    className="text-center inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                  </PageLink>
                  <PageLink
                    page="quote"
                    quote={{ division: 'Automotive Solutions' }}
                    className="text-center inline-flex items-center gap-2 border-2 border-[#102D63] text-[#102D63] hover:bg-[#102D63] hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
                  >
                    <span>Request Quote</span>
                  </PageLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SERVICES */}
      <section className="py-16 lg:py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
                SERVICE PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102D63] mt-1">
                Our Business Offerings
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PageLink
                page="services"
                className="text-center inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#102D63] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#102D63]/90 transition-colors"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
              </PageLink>
            </div>
          </div>

          {SERVICES.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-xl border border-gray-200 bg-gray-50/70 hover:border-[#102D63] transition-all flex flex-col justify-between"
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
                        {item.division === 'building'
                          ? 'Building & Property'
                          : 'Automotive Solutions'}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">{item.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#102D63]">{item.title}</h3>
                    {item.description && (
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="pt-4 mt-4 border-t border-gray-200">
                    <PageLink
                      page="quote"
                      quote={{
                        division:
                          item.division === 'building'
                            ? 'Building & Property'
                            : 'Automotive Solutions',
                        service: item.title
                      }}
                      className="text-xs font-bold uppercase tracking-wider text-[#E20D16] hover:text-[#102D63] inline-flex items-center gap-1"
                    >
                      <span>Enquire / Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </PageLink>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Structured Scope Card 1 */}
              <div className="p-7 rounded-2xl border border-gray-200 bg-gray-50 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#102D63]">
                      Building &amp; Property Scope
                    </h3>
                    <p className="text-xs text-gray-500">Service Categories</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  {SERVICE_CATEGORIES.building.map((cat) => (
                    <li key={cat} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E20D16] shrink-0" />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structured Scope Card 2 */}
              <div className="p-7 rounded-2xl border border-gray-200 bg-gray-50 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                    <Car className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#102D63]">Automotive Solutions Scope</h3>
                    <p className="text-xs text-gray-500">Service Categories</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  {SERVICE_CATEGORIES.automotive.map((cat) => (
                    <li key={cat} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E20D16] shrink-0" />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. WHY CHOOSE OUR DESIRE LTD */}
      <section className="py-16 lg:py-20 bg-[#102D63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
              OUR STANDARD OF SERVICE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">Why Choose OUR DESIRE LTD</h2>
            <p className="text-white/80 text-base">
              We earn the confidence of individuals and corporate clients through disciplined
              execution, clear communication, and unwavering accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-white/5 border border-white/15 hover:border-[#F5B51B] transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F5B51B] text-[#102D63] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. VISION AND MISSION */}
      <section className="py-16 lg:py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="p-8 sm:p-10 rounded-2xl bg-gray-50 border-t-4 border-[#102D63] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-[#102D63] font-bold text-xs uppercase tracking-widest">
                <Eye className="w-5 h-5 text-[#E20D16]" />
                <span>Our Corporate Vision</span>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-[#102D63] leading-relaxed">
                &ldquo;To become a leading and trusted multi-sector company in Kenya and beyond,
                recognised for excellence in building and property solutions, automotive services,
                innovation and sustainable business growth.&rdquo;
              </p>
            </div>

            {/* Mission Card */}
            <div className="p-8 sm:p-10 rounded-2xl bg-gray-50 border-t-4 border-[#E20D16] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-[#102D63] font-bold text-xs uppercase tracking-widest">
                <Target className="w-5 h-5 text-[#E20D16]" />
                <span>Our Corporate Mission</span>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-[#102D63] leading-relaxed">
                &ldquo;To deliver reliable, quality-driven and customer-focused building, property
                and automotive solutions through professionalism, integrity, innovation and a
                commitment to exceeding customer expectations.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CORPORATE VALUES */}
      <section className="py-16 lg:py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
              GUIDING PRINCIPLES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102D63]">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-[#E20D16] tracking-widest">
                      {val.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#102D63]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#102D63] mb-1.5">{val.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. REQUEST A QUOTATION CALL TO ACTION */}
      <section className="py-14 bg-[#E20D16] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
              {COMPANY_CONFIG.slogan}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to Discuss Your Building, Property, or Automotive Requirements?
            </h2>
            <p className="text-white/90 text-sm sm:text-base">
              Submit a structured quotation request to our team and receive a tailored corporate
              response.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <PageLink
              page="quote"
              className="text-center inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#0c224b] text-white font-bold text-sm uppercase tracking-wider px-7 py-4 rounded-xl shadow-lg transition-all"
            >
              <span>REQUEST A QUOTATION</span>
              <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
            </PageLink>
          </div>
        </div>
      </section>

      {/* 9. CONTACT INFORMATION STRIP */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#102D63] text-[#F5B51B] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#102D63]">
                  Call or WhatsApp Us
                </h3>
                <div className="mt-1.5 space-y-1 text-sm">
                  {COMPANY_CONFIG.phones.map((p) => (
                    <div key={p.raw} className="flex items-center gap-2">
                      <a
                        href={`tel:${p.raw}`}
                        className="font-semibold text-[#102D63] hover:text-[#E20D16]"
                      >
                        {p.display}
                      </a>
                      <a
                        href={`https://wa.me/${p.wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs px-2 py-0.5 rounded bg-emerald-600/10 text-emerald-800 font-semibold hover:bg-emerald-600/20"
                      >
                        WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#102D63] text-[#F5B51B] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#102D63]">
                  Official Email
                </h3>
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="mt-1.5 inline-block text-sm font-semibold text-[#102D63] hover:text-[#E20D16] break-all"
                >
                  {COMPANY_CONFIG.email}
                </a>
                <p className="text-xs text-gray-500 mt-1">
                  Direct corporate enquiries &amp; quotes
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#102D63] text-[#F5B51B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#102D63]">
                  Postal Address &amp; Location
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#102D63]">
                  {COMPANY_CONFIG.postalAddress}
                </p>
                <p className="text-xs text-gray-500 mt-1">{COMPANY_CONFIG.locationFocus}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
