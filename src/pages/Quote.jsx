import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle2, MessageSquare, Send, Copy, Check } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';
import { SERVICES } from '../config/services.js';

// Prepares the request for the customer to send by email or WhatsApp.
// Nothing is sent automatically, so the page never claims that it was.
export default function Quote() {
  const [searchParams] = useSearchParams();
  const divisionId = searchParams.get('division');
  const presetDivision =
    COMPANY_CONFIG.divisions.find((d) => d.id === divisionId)?.name || 'Building & Property';
  const presetService =
    SERVICES.find((s) => s.division === divisionId && s.title === searchParams.get('service'))
      ?.title || '';

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    division: presetDivision,
    serviceRequired: presetService,
    description: '',
    estimatedBudget: '',
    preferredContact: 'Email (ourdesireltd2@gmail.com)'
  });

  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, division: presetDivision, serviceRequired: presetService }));
    setValidatedPayload(null);
  }, [presetDivision, presetService]);

  // Any edit discards the prepared message so an outdated version can't be sent
  const updateForm = (next) => {
    setFormData(next);
    setValidatedPayload(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Customer full name is required.';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Telephone number is required.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid telephone number.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.division) newErrors.division = 'Please select a business division.';
    if (!formData.serviceRequired.trim())
      newErrors.serviceRequired = 'Please specify the service required.';
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      newErrors.description =
        'Please provide at least 15 characters describing your project or service requirement.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setValidatedPayload(null);
      return;
    }

    const referenceCode = `ODL-Q-${Date.now().toString().slice(-6)}`;
    const summaryText = [
      `OUR DESIRE LTD — QUOTATION REQUEST (${referenceCode})`,
      `--------------------------------------------------`,
      `Customer Full Name: ${formData.fullName.trim()}`,
      `Company Name: ${formData.companyName.trim() || 'Individual Client'}`,
      `Phone Number: ${formData.phone.trim()}`,
      `Email Address: ${formData.email.trim()}`,
      `Business Division: ${formData.division}`,
      `Service Required: ${formData.serviceRequired.trim()}`,
      `Estimated Budget: ${formData.estimatedBudget.trim() || 'Not specified'}`,
      `Preferred Contact Method: ${formData.preferredContact}`,
      ``,
      `Project / Service Description:`,
      `${formData.description.trim()}`
    ].join('\n');

    const mailtoHref = `mailto:${COMPANY_CONFIG.email}?subject=${encodeURIComponent(
      `Quotation Request [${referenceCode}] - ${formData.division} - ${formData.fullName.trim()}`
    )}&body=${encodeURIComponent(summaryText)}`;

    const whatsappHref = `https://wa.me/${COMPANY_CONFIG.phones[0].wa}?text=${encodeURIComponent(
      summaryText
    )}`;

    setValidatedPayload({
      referenceCode,
      summaryText,
      mailtoHref,
      whatsappHref
    });
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(validatedPayload.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked by the browser: the summary stays visible to copy by hand
    }
  };

  const divisionServices = SERVICES.filter((s) =>
    formData.division === 'Building & Property'
      ? s.division === 'building'
      : s.division === 'automotive'
  );

  return (
    <div className="bg-white">
      <section className="bg-[#102D63] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
            CORPORATE QUOTATION DESK
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Request a Quotation</h1>
          <p className="text-white/85 max-w-2xl mt-4 text-base sm:text-lg">
            Complete the structured form below to prepare and dispatch your quotation request
            directly to <strong>{COMPANY_CONFIG.email}</strong>.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Quotation Form */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-6"
              >
                <div className="border-b border-gray-200 pb-4">
                  <h2 className="text-xl font-bold text-[#102D63]">
                    Client &amp; Requirement Details
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Fields marked with * are required for accurate quotation preparation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Customer Full Name *
                    </label>
                    <input
                      id="quote-fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => updateForm({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Jane Wanjiku"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#E20D16] font-semibold mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-companyName"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Company Name (Optional)
                    </label>
                    <input
                      id="quote-companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => updateForm({ ...formData, companyName: e.target.value })}
                      placeholder="For corporate or business enquiries"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateForm({ ...formData, phone: e.target.value })}
                      placeholder="+254 7XX XXX XXX"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#E20D16] font-semibold mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateForm({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#E20D16] font-semibold mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-division"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Business Division *
                    </label>
                    <select
                      id="quote-division"
                      value={formData.division}
                      onChange={(e) =>
                        updateForm({
                          ...formData,
                          division: e.target.value,
                          serviceRequired: ''
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm font-semibold text-[#102D63] focus:outline-none focus:border-[#102D63]"
                    >
                      <option value="Building & Property">Building &amp; Property</option>
                      <option value="Automotive Solutions">Automotive Solutions</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-serviceRequired"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Service Required *
                    </label>
                    {divisionServices.length > 0 ? (
                      <select
                        id="quote-serviceRequired"
                        value={formData.serviceRequired}
                        onChange={(e) =>
                          updateForm({ ...formData, serviceRequired: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm text-[#102D63] focus:outline-none focus:border-[#102D63]"
                      >
                        <option value="">Select a service...</option>
                        {divisionServices.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title} ({s.category})
                          </option>
                        ))}
                        <option value="Custom / General Division Enquiry">
                          Custom / General Division Enquiry
                        </option>
                      </select>
                    ) : (
                      <input
                        id="quote-serviceRequired"
                        type="text"
                        value={formData.serviceRequired}
                        onChange={(e) =>
                          updateForm({ ...formData, serviceRequired: e.target.value })
                        }
                        placeholder={
                          formData.division === 'Building & Property'
                            ? 'e.g. Building services, Property services...'
                            : 'e.g. Automotive products, Vehicle-related services...'
                        }
                        className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                      />
                    )}
                    {errors.serviceRequired && (
                      <p className="text-xs text-[#E20D16] font-semibold mt-1">
                        {errors.serviceRequired}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-description"
                    className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                  >
                    Project or Service Description *
                  </label>
                  <textarea
                    id="quote-description"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => updateForm({ ...formData, description: e.target.value })}
                    placeholder="Describe your scope, timeline, location, or specific requirements..."
                    className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                  />
                  {errors.description && (
                    <p className="text-xs text-[#E20D16] font-semibold mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-estimatedBudget"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Estimated Budget (Optional)
                    </label>
                    <input
                      id="quote-estimatedBudget"
                      type="text"
                      value={formData.estimatedBudget}
                      onChange={(e) => updateForm({ ...formData, estimatedBudget: e.target.value })}
                      placeholder="e.g. KES 250,000 (Optional)"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-preferredContact"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5"
                    >
                      Preferred Contact Method
                    </label>
                    <select
                      id="quote-preferredContact"
                      value={formData.preferredContact}
                      onChange={(e) =>
                        updateForm({ ...formData, preferredContact: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm text-[#102D63] focus:outline-none focus:border-[#102D63]"
                    >
                      <option value="Email (ourdesireltd2@gmail.com)">Email</option>
                      <option value="Telephone Call">Telephone Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-md transition-all"
                >
                  <Send className="w-4 h-4 text-[#F5B51B]" />
                  <span>Validate &amp; Prepare Quotation Dispatch</span>
                </button>
              </form>

              {/* Honest Validated Dispatch Box */}
              {validatedPayload && (
                <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-[#102D63] text-white border-2 border-[#F5B51B] space-y-5 shadow-xl">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#F5B51B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#F5B51B]">
                        Reference: {validatedPayload.referenceCode}
                      </span>
                      <h3 className="text-xl font-bold mt-0.5">
                        Quotation Request Validated &amp; Ready to Dispatch
                      </h3>
                      <p className="text-sm text-white/85 mt-1 leading-relaxed">
                        Your request has been formatted for <strong>{COMPANY_CONFIG.email}</strong>.
                        Click below to transmit directly via your email client or WhatsApp so our
                        team receives your complete specification immediately.
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-xl bg-black/30 text-xs text-white/90 whitespace-pre-wrap font-mono border border-white/10">
                    {validatedPayload.summaryText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={validatedPayload.mailtoHref}
                      className="inline-flex items-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg shadow transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#F5B51B]" />
                      <span>Send via Email ({COMPANY_CONFIG.email})</span>
                    </a>

                    <a
                      href={validatedPayload.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg shadow transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-xs uppercase tracking-wider px-4 py-3.5 rounded-lg transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#F5B51B]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Contact Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-2xl bg-[#102D63] text-white space-y-5">
                <h3 className="text-lg font-bold text-[#F5B51B]">Direct Quotation Desk</h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Prefer to speak directly with our team regarding an urgent Building &amp; Property
                  or Automotive Solutions requirement? Reach us through our official channels:
                </p>

                <div className="space-y-3 text-sm pt-2 border-t border-white/15">
                  {COMPANY_CONFIG.phones.map((p) => (
                    <div key={p.raw}>
                      <a
                        href={`tel:${p.raw}`}
                        className="flex items-center gap-2 font-bold hover:text-[#F5B51B]"
                      >
                        <Phone className="w-4 h-4 text-[#F5B51B]" />
                        <span>{p.display}</span>
                      </a>
                    </div>
                  ))}
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="flex items-center gap-2 font-bold hover:text-[#F5B51B] break-all"
                  >
                    <Mail className="w-4 h-4 text-[#F5B51B] shrink-0" />
                    <span>{COMPANY_CONFIG.email}</span>
                  </a>
                  <div className="flex items-start gap-2 text-white/85">
                    <MapPin className="w-4 h-4 text-[#F5B51B] shrink-0 mt-0.5" />
                    <span>{COMPANY_CONFIG.postalAddress}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
