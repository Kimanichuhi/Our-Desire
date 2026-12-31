import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send, ExternalLink } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';
import PageLink from '../components/PageLink.jsx';

export default function Contact() {
  const [enquiry, setEnquiry] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState(null);

  // Any edit discards the prepared message so an outdated version can't be sent
  const updateEnquiry = (next) => {
    setEnquiry(next);
    setPreparedMailto(null);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.email.trim() || !enquiry.message.trim()) {
      setError('Please complete your name, email address, and message before dispatching.');
      setPreparedMailto(null);
      return;
    }
    setError('');
    const body = [
      `OUR DESIRE LTD — CUSTOMER ENQUIRY`,
      `Name: ${enquiry.name.trim()}`,
      `Email: ${enquiry.email.trim()}`,
      `Phone: ${enquiry.phone.trim() || 'Not provided'}`,
      ``,
      `Message:`,
      `${enquiry.message.trim()}`
    ].join('\n');

    setPreparedMailto({
      mailto: `mailto:${COMPANY_CONFIG.email}?subject=${encodeURIComponent(
        enquiry.subject.trim() || `General Enquiry from ${enquiry.name.trim()}`
      )}&body=${encodeURIComponent(body)}`,
      whatsapp: `https://wa.me/${COMPANY_CONFIG.phones[0].wa}?text=${encodeURIComponent(body)}`
    });
  };

  return (
    <div className="bg-white">
      <section className="bg-[#102D63] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
            GET IN TOUCH
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Contact OUR DESIRE LTD</h1>
          <p className="text-white/85 max-w-2xl mt-4 text-base sm:text-lg">
            Connect with our team in Ol Joro Orok, Kenya for Building &amp; Property and Automotive
            Solutions enquiries.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Official Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Telephone 1 */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Official Telephone 01
              </h2>
              <a
                href={`tel:${COMPANY_CONFIG.phones[0].raw}`}
                className="block text-lg font-bold text-[#102D63] hover:text-[#E20D16]"
              >
                {COMPANY_CONFIG.phones[0].display}
              </a>
              <a
                href={`https://wa.me/${COMPANY_CONFIG.phones[0].wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            {/* Telephone 2 */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Official Telephone 02
              </h2>
              <a
                href={`tel:${COMPANY_CONFIG.phones[1].raw}`}
                className="block text-lg font-bold text-[#102D63] hover:text-[#E20D16]"
              >
                {COMPANY_CONFIG.phones[1].display}
              </a>
              <a
                href={`https://wa.me/${COMPANY_CONFIG.phones[1].wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            {/* Email */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Official Email Address
              </h2>
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="block text-base font-bold text-[#102D63] hover:text-[#E20D16] break-all"
              >
                {COMPANY_CONFIG.email}
              </a>
              <p className="text-xs text-gray-500">Click to launch direct email</p>
            </div>

            {/* Postal Address */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#102D63] text-[#F5B51B] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Official Postal Address
              </h2>
              <p className="text-base font-bold text-[#102D63]">{COMPANY_CONFIG.postalAddress}</p>
              <p className="text-xs text-gray-500">Nyandarua County, Kenya</p>
            </div>
          </div>

          {/* Enquiry Form + Ol Joro Orok Location Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Customer Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleEnquirySubmit}
                className="p-6 sm:p-8 rounded-2xl bg-gray-50 border border-gray-200 space-y-5"
              >
                <div>
                  <h2 className="text-2xl font-bold text-[#102D63]">Send a Customer Enquiry</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    For formal pricing requests, you may also use our dedicated{' '}
                    <PageLink page="quote" className="text-[#E20D16] font-bold underline">
                      Request a Quotation
                    </PageLink>{' '}
                    desk.
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-[#E20D16]/10 border border-[#E20D16] text-[#E20D16] text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={enquiry.name}
                      onChange={(e) => updateEnquiry({ ...enquiry, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={enquiry.email}
                      onChange={(e) => updateEnquiry({ ...enquiry, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1"
                    >
                      Telephone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={enquiry.phone}
                      onChange={(e) => updateEnquiry({ ...enquiry, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-subject"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1"
                    >
                      Subject
                    </label>
                    <input
                      id="enquiry-subject"
                      type="text"
                      value={enquiry.subject}
                      onChange={(e) => updateEnquiry({ ...enquiry, subject: e.target.value })}
                      placeholder="Building & Property / Automotive / General"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={enquiry.message}
                    onChange={(e) => updateEnquiry({ ...enquiry, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4 text-[#F5B51B]" />
                  <span>Prepare Enquiry Dispatch</span>
                </button>

                {preparedMailto && (
                  <div className="p-4 rounded-xl bg-[#102D63] text-white space-y-3">
                    <p className="text-xs font-semibold text-[#F5B51B]">
                      Enquiry validated. Choose your preferred dispatch channel:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={preparedMailto.mailto}
                        className="inline-flex items-center gap-1.5 bg-[#E20D16] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email</span>
                      </a>
                      <a
                        href={preparedMailto.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Location Focus: Ol Joro Orok, Nyandarua County (No invented street address) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-gray-50">
              <div className="p-6 bg-[#102D63] text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
                  REGIONAL PRESENCE
                </span>
                <h3 className="text-xl font-bold mt-1">Ol Joro Orok, Nyandarua County</h3>
                <p className="text-xs text-white/80 mt-1">{COMPANY_CONFIG.postalAddress}</p>
              </div>

              <div className="w-full h-72 bg-gray-200 relative">
                <iframe
                  title="Ol Joro Orok, Nyandarua County Location Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=36.3139%2C-0.1125%2C36.4139%2C-0.0325&layer=mapnik&marker=-0.0725%2C36.3639"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="p-5 text-xs text-gray-600 flex items-center justify-between">
                <span>Area Focus: Ol Joro Orok, Kenya</span>
                <a
                  href="https://www.openstreetmap.org/?mlat=-0.0725&mlon=36.3639#map=14/-0.0725/36.3639"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#102D63] font-bold hover:text-[#E20D16] inline-flex items-center gap-1"
                >
                  <span>Open Larger Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
