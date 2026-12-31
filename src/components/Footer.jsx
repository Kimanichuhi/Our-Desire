import React from 'react';
import {
  Building2,
  Car,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';
import PageLink from './PageLink.jsx';
import Logo from './Logo.jsx';

export default function Footer({ onOpenLegal }) {
  const socials = Object.entries(COMPANY_CONFIG.socials).filter(([, url]) => url);

  return (
    <footer className="bg-[#102D63] text-white border-t-4 border-[#F5B51B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <Logo variant="footer" />
            <p className="text-[#F5B51B] font-bold tracking-widest text-xs uppercase pt-1">
              {COMPANY_CONFIG.slogan}
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              A Kenyan multi-sector company delivering quality-driven, reliable solutions in
              Building & Property and Automotive Solutions for individuals and corporate clients.
            </p>
            {socials.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {socials.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#F5B51B]" />
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Business Divisions */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#F5B51B] mb-4">
              Business Divisions
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <PageLink
                  page="building"
                  className="flex items-center gap-2 text-white/85 hover:text-[#F5B51B] transition-colors"
                >
                  <Building2 className="w-4 h-4 text-[#E20D16]" />
                  <span>Building & Property</span>
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="automotive"
                  className="flex items-center gap-2 text-white/85 hover:text-[#F5B51B] transition-colors"
                >
                  <Car className="w-4 h-4 text-[#F5B51B]" />
                  <span>Automotive Solutions</span>
                </PageLink>
              </li>
              <li className="pt-2">
                <PageLink
                  page="quote"
                  className="text-center inline-flex items-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PageLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#F5B51B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Our Services' },
                { id: 'why', label: 'Why Choose Us' },
                { id: 'contact', label: 'Contact Us' },
                { id: 'quote', label: 'Request a Quote' }
              ].map((link) => (
                <li key={link.id}>
                  <PageLink
                    page={link.id}
                    className="text-white/85 hover:text-[#F5B51B] transition-colors inline-flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#E20D16]" />
                    <span>{link.label}</span>
                  </PageLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact Details */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#F5B51B] mb-4">
              Official Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              {COMPANY_CONFIG.phones.map((phone) => (
                <li key={phone.raw} className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <a
                      href={`tel:${phone.raw}`}
                      className="hover:text-[#F5B51B] font-semibold transition-colors"
                    >
                      {phone.display}
                    </a>
                    <a
                      href={`https://wa.me/${phone.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/65 hover:text-[#F5B51B] transition-colors"
                    >
                      Chat via WhatsApp
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="hover:text-[#F5B51B] break-all transition-colors"
                >
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.postalAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Legal & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_CONFIG.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#F5B51B] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#F5B51B] transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
