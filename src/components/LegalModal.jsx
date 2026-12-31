import React, { useEffect } from 'react';
import { X, FileText, Lock } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.js';

export default function LegalModal({ type, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-200">
        <div className="sticky top-0 bg-[#102D63] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {type === 'privacy' && <Lock className="w-4 h-4 text-[#F5B51B]" />}
            {type === 'terms' && <FileText className="w-4 h-4 text-[#F5B51B]" />}
            <h3 id="legal-modal-title" className="text-base font-bold uppercase tracking-wider">
              {type === 'privacy' && 'Privacy Policy — OUR DESIRE LTD'}
              {type === 'terms' && 'Terms & Conditions — OUR DESIRE LTD'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 text-sm text-gray-700 space-y-4 leading-relaxed">
          {type === 'privacy' && (
            <>
              <p>
                <strong>OUR DESIRE LTD</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the
                Company&rdquo;) respects the privacy of all individual customers, businesses, and
                corporate clients who interact with our website and submit enquiries or quotation
                requests.
              </p>
              <h4 className="font-bold text-[#102D63]">1. Information Collected</h4>
              <p>
                When you submit a quotation request or customer enquiry, we collect only the contact
                and project details you voluntarily provide (such as your name, company name,
                telephone number, email address, and service requirements).
              </p>
              <h4 className="font-bold text-[#102D63]">2. Purpose of Use</h4>
              <p>
                Information submitted is used exclusively to respond to your enquiry, prepare
                requested quotations in Building &amp; Property or Automotive Solutions, and
                communicate regarding confirmed engagements.
              </p>
              <h4 className="font-bold text-[#102D63]">3. Contact for Privacy Enquiries</h4>
              <p>
                For any questions regarding your personal or corporate data, please contact us at{' '}
                <strong>{COMPANY_CONFIG.email}</strong> or {COMPANY_CONFIG.postalAddress}.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                Welcome to the official corporate website of <strong>OUR DESIRE LTD</strong>. By
                accessing and using this website, you agree to comply with these Terms &amp;
                Conditions.
              </p>
              <h4 className="font-bold text-[#102D63]">1. Informational &amp; Quotation Scope</h4>
              <p>
                Content presented on this website provides an overview of OUR DESIRE LTD and our two
                divisions: Building &amp; Property and Automotive Solutions. Formal commercial
                commitments are governed by written quotations and agreements issued by OUR DESIRE
                LTD.
              </p>
              <h4 className="font-bold text-[#102D63]">2. Intellectual Property</h4>
              <p>
                The name OUR DESIRE LTD, our official logo, our corporate slogan (&ldquo;YOUR
                VISION, OUR COMMITMENT.&rdquo;), and original corporate materials remain the
                property of OUR DESIRE LTD.
              </p>
              <h4 className="font-bold text-[#102D63]">3. Governing Jurisdiction</h4>
              <p>These terms are governed by the laws of the Republic of Kenya.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
