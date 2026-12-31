import React, { useState, useEffect, useRef } from 'react';
import {
  Building2,
  Car,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Clock,
  Users,
  Scale,
  BadgeDollarSign,
  Handshake,
  Lightbulb,
  TrendingUp,
  Target,
  Eye,
  Upload,
  Plus,
  Trash2,
  Edit3,
  Settings,
  MessageSquare,
  Send,
  Copy,
  Check,
  ExternalLink,
  Layers,
  FileText,
  Lock,
  Sparkles,
  ChevronRight,
  AlertCircle,
  Info
} from 'lucide-react';

// ============================================================================
// CENTRALIZED CORPORATE CONFIGURATION & BRAND TOKENS
// ============================================================================
const COMPANY_CONFIG = {
  name: 'OUR DESIRE LTD',
  slogan: 'YOUR VISION, OUR COMMITMENT.',
  divisions: [
    { id: 'building', name: 'Building & Property' },
    { id: 'automotive', name: 'Automotive Solutions' }
  ],
  phones: [
    { display: '+254 713 467 005', raw: '+254713467005', wa: '254713467005' },
    { display: '+254 729 524 550', raw: '+254729524550', wa: '254729524550' }
  ],
  email: 'ourdesireltd2@gmail.com',
  postalAddress: 'P.O. Box 17–20302, Ol Joro Orok, Kenya.',
  locationFocus: 'Ol Joro Orok, Nyandarua County, Kenya',
  primaryMarket: 'Individuals and corporate clients',
  colors: {
    navy: '#102D63',
    red: '#E20D16',
    yellow: '#F5B51B',
    white: '#FFFFFF'
  }
};

const CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity',
    description: 'Conducting business honestly and transparently.',
    icon: ShieldCheck
  },
  {
    number: '02',
    title: 'Excellence',
    description: 'Maintaining high standards in every undertaking.',
    icon: Award
  },
  {
    number: '03',
    title: 'Reliability',
    description: 'Delivering on commitments.',
    icon: Clock
  },
  {
    number: '04',
    title: 'Innovation',
    description: 'Embracing modern ideas and technology.',
    icon: Lightbulb
  },
  {
    number: '05',
    title: 'Customer Satisfaction',
    description: 'Putting customers at the centre of our operations.',
    icon: Users
  },
  {
    number: '06',
    title: 'Professionalism',
    description: 'Maintaining responsible and ethical business practices.',
    icon: Scale
  },
  {
    number: '07',
    title: 'Growth',
    description: 'Building lasting relationships and sustainable opportunities.',
    icon: TrendingUp
  }
];

const WHY_CHOOSE_PILLARS = [
  {
    title: 'Commitment to Quality',
    description: 'Every engagement is guided by rigorous quality standards designed to deliver dependable outcomes.',
    icon: Award
  },
  {
    title: 'Professionalism',
    description: 'Structured, ethical, and accountable corporate conduct across all client interactions.',
    icon: Scale
  },
  {
    title: 'Reliable Solutions',
    description: 'Consistent execution and dependable follow-through tailored to practical client requirements.',
    icon: Clock
  },
  {
    title: 'Customer-Focused Approach',
    description: 'Listening closely to individual and corporate clients to align solutions with their specific goals.',
    icon: Users
  },
  {
    title: 'Integrity and Transparency',
    description: 'Clear communication, honest assessments, and straightforward commercial engagements.',
    icon: ShieldCheck
  },
  {
    title: 'Competitive Value',
    description: 'Balanced, cost-conscious solutions engineered to maximize long-term practical value.',
    icon: BadgeDollarSign
  },
  {
    title: 'Long-Term Relationships',
    description: 'Focused on building enduring partnerships founded on mutual trust and shared progress.',
    icon: Handshake
  }
];

const SERVICE_CATEGORIES = {
  building: [
    'Building services',
    'Property services',
    'Construction-related services',
    'Property-related solutions',
    'Other confirmed business offerings'
  ],
  automotive: [
    'Automotive products',
    'Vehicle-related services',
    'Automotive solutions',
    'Other confirmed business offerings'
  ]
};

const FUTURE_MODULES = [
  { title: 'Company Projects & Portfolio', status: 'Modular Slot Ready' },
  { title: 'Building & Property Project Gallery', status: 'Modular Slot Ready' },
  { title: 'Automotive Product Catalogue', status: 'Modular Slot Ready' },
  { title: 'Company News & Announcements', status: 'Modular Slot Ready' },
  { title: 'Downloadable Quotation & Invoice Docs', status: 'Modular Slot Ready' },
  { title: 'Verified Customer Testimonials', status: 'Modular Slot Ready' },
  { title: 'Corporate Partnerships Directory', status: 'Modular Slot Ready' },
  { title: 'Online Quotation Tracking', status: 'Modular Slot Ready' },
  { title: 'Client Customer Portal', status: 'Modular Slot Ready' },
  { title: 'Executive Administrative Dashboard', status: 'Modular Slot Ready' }
];

// High-resolution balanced photography representing both divisions equally
const MEDIA_ASSETS = {
  buildingHero:
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
  buildingSecondary:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85',
  automotiveHero:
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85',
  automotiveSecondary:
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85',
  corporateAbout:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85'
};

// ============================================================================
// OFFICIAL LOGO SLOT COMPONENT
// Never redraws or invents an alternative graphic logo. Allows uploading the
// exact original logo file while preserving aspect ratio & white/transparent bg.
// ============================================================================
function OfficialLogoSlot({ logoSrc, onUploadClick, variant = 'header' }) {
  const isFooter = variant === 'footer';

  return (
    <div className="flex items-center gap-3 select-none">
      {logoSrc ? (
        <div
          className={`relative group flex items-center justify-center rounded-lg overflow-hidden transition-all ${
            isFooter
              ? 'bg-white px-3 py-2 shadow-sm max-w-[210px]'
              : 'bg-white px-2 py-1 max-w-[190px] sm:max-w-[220px]'
          }`}
        >
          <img
            src={logoSrc}
            alt="OUR DESIRE LTD Official Logo"
            className="h-11 sm:h-12 w-auto max-w-full object-contain block"
          />
          <button
            type="button"
            onClick={onUploadClick}
            title="Replace Official Logo File"
            className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity absolute inset-0 bg-[#102D63]/85 text-white text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5 text-[#F5B51B]" />
            Change Logo
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onUploadClick}
          title="Click to upload the exact official OUR DESIRE LTD logo image"
          className={`group flex items-center gap-2.5 text-left rounded-lg border-2 border-dashed transition-all px-3 py-2 ${
            isFooter
              ? 'bg-white border-[#F5B51B] text-[#102D63] hover:bg-gray-50'
              : 'bg-white border-[#102D63]/40 hover:border-[#E20D16] text-[#102D63]'
          }`}
        >
          <div className="w-8 h-8 rounded bg-[#102D63]/10 flex items-center justify-center shrink-0 group-hover:bg-[#E20D16]/10 transition-colors">
            <Upload className="w-4 h-4 text-[#102D63] group-hover:text-[#E20D16]" />
          </div>
          <div className="leading-tight">
            <span className="block text-xs sm:text-sm font-bold tracking-wider text-[#102D63]">
              OUR DESIRE LTD
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#E20D16]">
              Official Logo Slot • Upload
            </span>
          </div>
        </button>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // Active View State ('home' | 'about' | 'services' | 'building' | 'automotive' | 'why' | 'quote' | 'contact')
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Official Logo State (Persisted in localStorage so user's uploaded logo stays active)
  const [logoDataUrl, setLogoDataUrl] = useState(() => {
    try {
      return localStorage.getItem('odl_official_logo') || null;
    } catch {
      return null;
    }
  });
  const logoInputRef = useRef(null);

  // Editable Service Management State (Admin Mode)
  const [adminMode, setAdminMode] = useState(false);
  const [services, setServices] = useState(() => {
    try {
      const saved = localStorage.getItem('odl_confirmed_services');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Pre-selected division when clicking "Request Quote" from Building or Automotive
  const [quotePresetDivision, setQuotePresetDivision] = useState('');
  const [quotePresetService, setQuotePresetService] = useState('');

  // Legal & Future Roadmap Modals
  const [activeModal, setActiveModal] = useState(null); // 'privacy' | 'terms' | 'socials' | 'roadmap' | null

  // Configurable Social Media Links
  const [socialLinks, setSocialLinks] = useState(() => {
    try {
      const saved = localStorage.getItem('odl_social_links');
      return saved
        ? JSON.parse(saved)
        : {
            linkedin: '',
            facebook: '',
            instagram: '',
            x: ''
          };
    } catch {
      return { linkedin: '', facebook: '', instagram: '', x: '' };
    }
  });

  // Load Josefin Sans Google Font dynamically and set page title
  useEffect(() => {
    const linkId = 'josefin-sans-font';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
    document.title = 'OUR DESIRE LTD | Your Vision, Our Commitment.';
  }, []);

  // Persist services
  useEffect(() => {
    try {
      localStorage.setItem('odl_confirmed_services', JSON.stringify(services));
    } catch {
      // Ignore storage quota issues
    }
  }, [services]);

  // Persist social links
  useEffect(() => {
    try {
      localStorage.setItem('odl_social_links', JSON.stringify(socialLinks));
    } catch {
      // Ignore storage errors
    }
  }, [socialLinks]);

  // Handle Official Logo Upload
  const handleLogoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setLogoDataUrl(result);
      try {
        localStorage.setItem('odl_official_logo', result);
      } catch {
        // Fallback in memory if file is very large
      }
    };
    reader.readAsDataURL(file);
  };

  // Navigate cleanly and scroll to top
  const navigateTo = (page, options = {}) => {
    if (options.division) {
      setQuotePresetDivision(options.division);
    }
    if (options.service !== undefined) {
      setQuotePresetService(options.service);
    }
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigation Items matching exact prompt specification
  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'services', label: 'OUR SERVICES' },
    { id: 'building', label: 'BUILDING & PROPERTY' },
    { id: 'automotive', label: 'AUTOMOTIVE' },
    { id: 'why', label: 'WHY CHOOSE US' },
    { id: 'contact', label: 'CONTACT US' }
  ];

  return (
    <div
      style={{ fontFamily: "'Josefin Sans', sans-serif" }}
      className="min-h-screen flex flex-col bg-white text-[#102D63] selection:bg-[#F5B51B] selection:text-[#102D63]"
    >
      {/* Hidden File Input for Official Logo Upload */}
      <input
        ref={logoInputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleLogoFileChange}
        className="hidden"
        aria-label="Upload Official OUR DESIRE LTD Logo"
      />

      {/* ====================================================================
          TOP CORPORATE UTILITY BAR
      ==================================================================== */}
      <div className="bg-[#102D63] text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${COMPANY_CONFIG.phones[0].raw}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5B51B]" />
              <span>{COMPANY_CONFIG.phones[0].display}</span>
            </a>
            <a
              href={`tel:${COMPANY_CONFIG.phones[1].raw}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5B51B]" />
              <span>{COMPANY_CONFIG.phones[1].display}</span>
            </a>
            <a
              href={`mailto:${COMPANY_CONFIG.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#F5B51B] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#F5B51B]" />
              <span>{COMPANY_CONFIG.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-block text-white/80 tracking-wider uppercase font-semibold">
              {COMPANY_CONFIG.slogan}
            </span>
            <button
              type="button"
              onClick={() => setAdminMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                adminMode
                  ? 'bg-[#F5B51B] text-[#102D63]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Settings className="w-3 h-3" />
              {adminMode ? 'Admin Mode: ON' : 'Manage Services'}
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          STICKY CORPORATE NAVIGATION BAR
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Left: Official Logo */}
            <div className="flex items-center shrink-0">
              <OfficialLogoSlot
                logoSrc={logoDataUrl}
                onUploadClick={() => logoInputRef.current?.click()}
                variant="header"
              />
            </div>

            {/* Center: Horizontal Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden xl:flex items-center gap-1 2xl:gap-2"
            >
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`px-2.5 py-2 rounded-md text-xs font-bold tracking-wider transition-all relative ${
                      isActive
                        ? 'text-[#E20D16]'
                        : 'text-[#102D63] hover:text-[#E20D16] hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#E20D16] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: Highlighted REQUEST A QUOTE CTA & Mobile Hamburger */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('quote')}
                className="hidden sm:inline-flex items-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs tracking-wider uppercase px-4 py-3 rounded-lg shadow-md hover:shadow-lg transition-all border-b-2 border-[#102D63]"
              >
                <span>REQUEST A QUOTE</span>
                <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle Menu"
                className="xl:hidden p-2.5 rounded-lg text-[#102D63] hover:bg-gray-100 border border-gray-200 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-gray-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold tracking-wider flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#102D63] text-white'
                        : 'text-[#102D63] hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`w-4 h-4 ${isActive ? 'text-[#F5B51B]' : 'text-gray-400'}`}
                    />
                  </button>
                );
              })}

              <div className="pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => navigateTo('quote')}
                  className="w-full flex items-center justify-center gap-2 bg-[#E20D16] text-white font-bold text-sm tracking-wider uppercase px-5 py-3.5 rounded-lg shadow-md"
                >
                  <span>REQUEST A QUOTE</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          ADMIN SERVICE MANAGEMENT BANNER (WHEN ENABLED)
      ==================================================================== */}
      {adminMode && (
        <div className="bg-[#F5B51B] text-[#102D63] border-b border-[#102D63]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-semibold">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 shrink-0" />
              <span>
                Administrator Service Management Mode Active — Add, update, or remove confirmed
                offerings across Building & Property and Automotive Solutions.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('services')}
                className="px-3 py-1 rounded bg-[#102D63] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#102D63]/90"
              >
                Open Service Manager
              </button>
              <button
                type="button"
                onClick={() => setAdminMode(false)}
                className="px-2.5 py-1 rounded bg-white/80 text-[#102D63] text-xs font-bold uppercase"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MAIN MULTI-PAGE CONTENT ROUTER
      ==================================================================== */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <HomeView
            navigateTo={navigateTo}
            services={services}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
          />
        )}
        {activePage === 'about' && <AboutView navigateTo={navigateTo} />}
        {activePage === 'services' && (
          <ServicesOverviewView
            navigateTo={navigateTo}
            services={services}
            setServices={setServices}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
          />
        )}
        {activePage === 'building' && (
          <DivisionDetailView
            divisionKey="building"
            navigateTo={navigateTo}
            services={services}
            setServices={setServices}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
          />
        )}
        {activePage === 'automotive' && (
          <DivisionDetailView
            divisionKey="automotive"
            navigateTo={navigateTo}
            services={services}
            setServices={setServices}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
          />
        )}
        {activePage === 'why' && <WhyChooseUsView navigateTo={navigateTo} />}
        {activePage === 'quote' && (
          <QuotationView
            presetDivision={quotePresetDivision}
            presetService={quotePresetService}
            services={services}
          />
        )}
        {activePage === 'contact' && <ContactView navigateTo={navigateTo} />}
      </main>

      {/* ====================================================================
          PROFESSIONAL CORPORATE FOOTER
      ==================================================================== */}
      <footer className="bg-[#102D63] text-white border-t-4 border-[#F5B51B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Brand Identity */}
            <div className="space-y-4">
              <OfficialLogoSlot
                logoSrc={logoDataUrl}
                onUploadClick={() => logoInputRef.current?.click()}
                variant="footer"
              />
              <p className="text-[#F5B51B] font-bold tracking-widest text-xs uppercase pt-1">
                {COMPANY_CONFIG.slogan}
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                A Kenyan multi-sector company delivering quality-driven, reliable solutions in
                Building & Property and Automotive Solutions for individuals and corporate clients.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModal('socials')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#F5B51B]" />
                  Social Media Channels
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('roadmap')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <Layers className="w-3.5 h-3.5 text-[#F5B51B]" />
                  Future Modules
                </button>
              </div>
            </div>

            {/* Column 2: Business Divisions */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#F5B51B] mb-4">
                Business Divisions
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('building')}
                    className="flex items-center gap-2 text-white/85 hover:text-[#F5B51B] transition-colors"
                  >
                    <Building2 className="w-4 h-4 text-[#E20D16]" />
                    <span>Building & Property</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('automotive')}
                    className="flex items-center gap-2 text-white/85 hover:text-[#F5B51B] transition-colors"
                  >
                    <Car className="w-4 h-4 text-[#F5B51B]" />
                    <span>Automotive Solutions</span>
                  </button>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('quote')}
                    className="inline-flex items-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <span>Request a Quotation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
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
                    <button
                      type="button"
                      onClick={() => navigateTo(link.id)}
                      className="text-white/85 hover:text-[#F5B51B] transition-colors inline-flex items-center gap-1.5"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#E20D16]" />
                      <span>{link.label}</span>
                    </button>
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
                onClick={() => setActiveModal('privacy')}
                className="hover:text-[#F5B51B] transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('terms')}
                className="hover:text-[#F5B51B] transition-colors"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODALS: PRIVACY POLICY, TERMS & CONDITIONS, SOCIALS, FUTURE MODULES
      ==================================================================== */}
      {activeModal && (
        <CorporateModal
          type={activeModal}
          onClose={() => setActiveModal(null)}
          socialLinks={socialLinks}
          setSocialLinks={setSocialLinks}
        />
      )}
    </div>
  );
}

// ============================================================================
// 1. HOMEPAGE VIEW (ALL 10 REQUIRED SECTIONS IN BALANCED CORPORATE LAYOUT)
// ============================================================================
function HomeView({ navigateTo, services, adminMode, setAdminMode }) {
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
                YOUR VISION,{' '}
                <span className="text-[#F5B51B] block sm:inline">OUR COMMITMENT.</span>
              </h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal max-w-xl">
                At OUR DESIRE LTD, we are committed to transforming ideas into value through
                reliable building, property and automotive solutions. We combine professionalism,
                quality and dedication to deliver solutions that meet the needs of individuals and
                corporate clients.
              </p>

              {/* Primary CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigateTo('services')}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-sm tracking-wider uppercase px-7 py-4 rounded-xl shadow-lg transition-all"
                >
                  <span>EXPLORE OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F5B51B] text-[#102D63] font-bold text-sm tracking-wider uppercase px-7 py-4 rounded-xl shadow-lg transition-all"
                >
                  <span>CONTACT OUR TEAM</span>
                </button>
              </div>

              {/* Equal Division Quick Pills */}
              <div className="pt-4 grid grid-cols-2 gap-3 max-w-md">
                <button
                  type="button"
                  onClick={() => navigateTo('building')}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors"
                >
                  <Building2 className="w-5 h-5 text-[#F5B51B] shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Building &amp; Property
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('automotive')}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors"
                >
                  <Car className="w-5 h-5 text-[#F5B51B] shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Automotive Solutions
                  </span>
                </button>
              </div>
            </div>

            {/* Right Visual Column: Strictly Equal Dual-Division Showcase */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Panel 1: Building & Property */}
                <div
                  onClick={() => navigateTo('building')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && navigateTo('building')}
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
                </div>

                {/* Panel 2: Automotive Solutions */}
                <div
                  onClick={() => navigateTo('automotive')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && navigateTo('automotive')}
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
                </div>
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
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Read Full Company Profile</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </button>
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
                  <button
                    type="button"
                    onClick={() => navigateTo('building')}
                    className="inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('quote', { division: 'Building & Property', service: '' })
                    }
                    className="inline-flex items-center gap-2 border-2 border-[#102D63] text-[#102D63] hover:bg-[#102D63] hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
                  >
                    <span>Request Quote</span>
                  </button>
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
                  <button
                    type="button"
                    onClick={() => navigateTo('automotive')}
                    className="inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#102D63]/90 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('quote', { division: 'Automotive Solutions', service: '' })
                    }
                    className="inline-flex items-center gap-2 border-2 border-[#102D63] text-[#102D63] hover:bg-[#102D63] hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
                  >
                    <span>Request Quote</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SERVICES (CONFIRMED OFFERINGS & ADMIN MANAGEMENT PREVIEW) */}
      <section className="py-16 lg:py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E20D16]">
                SERVICE PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102D63] mt-1">
                Confirmed Business Offerings
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAdminMode(true);
                  navigateTo('services');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B51B]/20 hover:bg-[#F5B51B]/35 text-[#102D63] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Plus className="w-4 h-4 text-[#E20D16]" />
                <span>Add / Manage Offerings</span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('services')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#102D63] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#102D63]/90 transition-colors"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
              </button>
            </div>
          </div>

          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((item) => (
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
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo('quote', {
                          division:
                            item.division === 'building'
                              ? 'Building & Property'
                              : 'Automotive Solutions',
                          service: item.title
                        })
                      }
                      className="text-xs font-bold uppercase tracking-wider text-[#E20D16] hover:text-[#102D63] inline-flex items-center gap-1"
                    >
                      <span>Enquire / Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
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
                    <p className="text-xs text-gray-500">Confirmed Service Categories</p>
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
                    <h3 className="text-lg font-bold text-[#102D63]">
                      Automotive Solutions Scope
                    </h3>
                    <p className="text-xs text-gray-500">Confirmed Service Categories</p>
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

      {/* 5. WHY CHOOSE OUR DESIRE LTD (7 PILLARS, ZERO FABRICATED STATS) */}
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

      {/* 7. CORPORATE VALUES (ALL 7 EXACT VALUES) */}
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
            <button
              type="button"
              onClick={() => navigateTo('quote')}
              className="inline-flex items-center gap-2 bg-[#102D63] hover:bg-[#0c224b] text-white font-bold text-sm uppercase tracking-wider px-7 py-4 rounded-xl shadow-lg transition-all"
            >
              <span>REQUEST A QUOTATION</span>
              <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
            </button>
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
                <p className="text-xs text-gray-500 mt-1">Direct corporate enquiries &amp; quotes</p>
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

// ============================================================================
// 2. ABOUT US VIEW
// ============================================================================
function AboutView({ navigateTo }) {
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
                    We stand behind our official slogan—<strong>YOUR VISION, OUR COMMITMENT.</strong>
                    —by treating every client requirement with urgency, transparency, and respect.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('building')}
                      className="text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
                    >
                      Building &amp; Property
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('automotive')}
                      className="text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg"
                    >
                      Automotive Solutions
                    </button>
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

// ============================================================================
// 3. EDITABLE SERVICE MANAGER COMPONENT (SHARED BY SERVICES & DIVISION PAGES)
// ============================================================================
function ServiceManagerPanel({
  divisionFilter, // 'all' | 'building' | 'automotive'
  services,
  setServices,
  adminMode,
  setAdminMode,
  navigateTo
}) {
  const [newDivision, setNewDivision] = useState(
    divisionFilter === 'automotive' ? 'automotive' : 'building'
  );
  const [newCategory, setNewCategory] = useState(
    SERVICE_CATEGORIES[divisionFilter === 'automotive' ? 'automotive' : 'building'][0]
  );
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const targetDiv = divisionFilter === 'automotive' ? 'automotive' : 'building';
    setNewDivision(targetDiv);
    setNewCategory(SERVICE_CATEGORIES[targetDiv][0]);
  }, [divisionFilter]);

  const handleDivisionChange = (div) => {
    setNewDivision(div);
    setNewCategory(SERVICE_CATEGORIES[div][0]);
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setFormError('Please enter a confirmed service or offering title.');
      return;
    }
    setFormError('');

    if (editingId) {
      setServices((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                division: newDivision,
                category: newCategory,
                title: newTitle.trim(),
                description: newDescription.trim()
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      const entry = {
        id: `srv_${Date.now()}`,
        division: newDivision,
        category: newCategory,
        title: newTitle.trim(),
        description: newDescription.trim()
      };
      setServices((prev) => [entry, ...prev]);
    }

    setNewTitle('');
    setNewDescription('');
  };

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setNewDivision(item.division);
    setNewCategory(item.category);
    setNewTitle(item.title);
    setNewDescription(item.description || '');
    setAdminMode(true);
  };

  const handleDelete = (id) => {
    setServices((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setNewTitle('');
      setNewDescription('');
    }
  };

  const visibleServices =
    divisionFilter === 'all'
      ? services
      : services.filter((s) => s.division === divisionFilter);

  return (
    <div className="space-y-8">
      {/* Header & Admin Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-5 rounded-xl border border-gray-200">
        <div>
          <h3 className="text-lg font-bold text-[#102D63]">
            Confirmed Business Offerings Directory
          </h3>
          <p className="text-xs sm:text-sm text-gray-600">
            Only management-confirmed offerings are published here. Administrators can add or
            update confirmed entries anytime.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAdminMode((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${
            adminMode
              ? 'bg-[#102D63] text-white'
              : 'bg-[#F5B51B] text-[#102D63] hover:bg-[#e5a714]'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>{adminMode ? 'Close Service Editor' : 'Admin: Add / Edit Services'}</span>
        </button>
      </div>

      {/* Admin Add/Edit Form */}
      {adminMode && (
        <form
          onSubmit={handleSaveService}
          className="p-6 sm:p-8 rounded-2xl bg-[#102D63] text-white space-y-5 shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <h4 className="text-base font-bold uppercase tracking-wider text-[#F5B51B]">
              {editingId ? 'Edit Confirmed Business Offering' : 'Add Confirmed Business Offering'}
            </h4>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setNewTitle('');
                  setNewDescription('');
                }}
                className="text-xs text-white/80 hover:text-white underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          {formError && (
            <div className="p-3 rounded-lg bg-[#E20D16] text-white text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                Business Division
              </label>
              <select
                value={newDivision}
                onChange={(e) => handleDivisionChange(e.target.value)}
                disabled={divisionFilter !== 'all'}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white text-[#102D63] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#F5B51B]"
              >
                <option value="building">Building &amp; Property</option>
                <option value="automotive">Automotive Solutions</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                Offering Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white text-[#102D63] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#F5B51B]"
              >
                {SERVICE_CATEGORIES[newDivision].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                Confirmed Offering Title *
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter confirmed offering name"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white text-[#102D63] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F5B51B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
              Service Summary / Scope Description (Optional)
            </label>
            <textarea
              rows={2}
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Provide a brief factual summary of this confirmed offering..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-white text-[#102D63] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F5B51B]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#F5B51B] hover:bg-[#e5a714] text-[#102D63] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Save Changes' : 'Publish Confirmed Offering'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Published Services Grid OR Clean Category Structure */}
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
                    {item.division === 'building'
                      ? 'Building & Property'
                      : 'Automotive Solutions'}
                  </span>
                  {adminMode && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(item)}
                        title="Edit Offering"
                        className="p-1.5 rounded bg-gray-100 hover:bg-[#F5B51B]/30 text-[#102D63]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        title="Remove Offering"
                        className="p-1.5 rounded bg-gray-100 hover:bg-[#E20D16]/15 text-[#E20D16]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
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
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('quote', {
                      division:
                        item.division === 'building'
                          ? 'Building & Property'
                          : 'Automotive Solutions',
                      service: item.title
                    })
                  }
                  className="text-xs font-bold uppercase tracking-wider text-[#E20D16] hover:text-[#102D63] inline-flex items-center gap-1"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50/60 text-center max-w-2xl mx-auto space-y-3">
          <Info className="w-8 h-8 text-[#102D63] mx-auto" />
          <h4 className="text-lg font-bold text-[#102D63]">
            Confirmed Service Catalogue Ready for Management Entries
          </h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            In accordance with OUR DESIRE LTD corporate governance, specific operational
            offerings are published only once confirmed by management. Use the{' '}
            <strong>Admin: Add / Edit Services</strong> button above to publish offerings, or
            contact our team directly for bespoke enquiries.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setAdminMode(true)}
              className="inline-flex items-center gap-2 bg-[#102D63] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg"
            >
              <Plus className="w-4 h-4 text-[#F5B51B]" />
              <span>Add Confirmed Offering</span>
            </button>
            <button
              type="button"
              onClick={() =>
                navigateTo('quote', {
                  division:
                    divisionFilter === 'automotive'
                      ? 'Automotive Solutions'
                      : divisionFilter === 'building'
                      ? 'Building & Property'
                      : ''
                })
              }
              className="inline-flex items-center gap-2 bg-[#E20D16] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg"
            >
              <span>Submit Direct Enquiry</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. OUR SERVICES OVERVIEW VIEW
// ============================================================================
function ServicesOverviewView({
  navigateTo,
  services,
  setServices,
  adminMode,
  setAdminMode
}) {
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
            browse management-confirmed offerings.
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
              <button
                type="button"
                onClick={() => navigateTo('building')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102D63] hover:text-[#E20D16]"
              >
                <span>Open Building &amp; Property Division</span>
                <ArrowRight className="w-4 h-4" />
              </button>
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
              <button
                type="button"
                onClick={() => navigateTo('automotive')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102D63] hover:text-[#E20D16]"
              >
                <span>Open Automotive Solutions Division</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Service Manager */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceManagerPanel
            divisionFilter="all"
            services={services}
            setServices={setServices}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
            navigateTo={navigateTo}
          />
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 5. DEDICATED DIVISION LANDING VIEW (BUILDING & PROPERTY / AUTOMOTIVE)
// ============================================================================
function DivisionDetailView({
  divisionKey, // 'building' | 'automotive'
  navigateTo,
  services,
  setServices,
  adminMode,
  setAdminMode
}) {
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
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('quote', { division: config.divisionName, service: '' })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-lg transition-all"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5B51B] text-[#102D63] font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Make a Division Enquiry</span>
                </button>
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
                  <p className="text-xs text-gray-500 mt-1">
                    Confirmed {config.divisionName} category
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Service Management for this Division */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceManagerPanel
            divisionFilter={divisionKey}
            services={services}
            setServices={setServices}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
            navigateTo={navigateTo}
          />
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 6. WHY CHOOSE US VIEW
// ============================================================================
function WhyChooseUsView({ navigateTo }) {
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
              <button
                type="button"
                onClick={() => navigateTo('quote')}
                className="bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="bg-white hover:bg-[#F5B51B] text-[#102D63] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 7. REQUEST A QUOTATION VIEW (HONEST VALIDATION & DIRECT DISPATCH)
// Never displays a fake "Email sent" message unless processed—prepares a
// validated quotation dossier with one-click Mailto to ourdesireltd2@gmail.com,
// WhatsApp dispatch, and Clipboard Copy.
// ============================================================================
function QuotationView({ presetDivision, presetService, services }) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    division: presetDivision || 'Building & Property',
    serviceRequired: presetService || '',
    description: '',
    estimatedBudget: '',
    preferredContact: 'Email (ourdesireltd2@gmail.com)'
  });

  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetDivision) {
      setFormData((prev) => ({ ...prev, division: presetDivision }));
    }
    if (presetService !== undefined) {
      setFormData((prev) => ({ ...prev, serviceRequired: presetService }));
    }
  }, [presetDivision, presetService]);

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

  const handleCopySummary = () => {
    if (!validatedPayload) return;
    navigator.clipboard?.writeText(validatedPayload.summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const divisionServices = services.filter((s) =>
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
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Customer Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Jane Wanjiku"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#E20D16] font-semibold mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Company Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="For corporate or business enquiries"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+254 7XX XXX XXX"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#E20D16] font-semibold mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Business Division *
                    </label>
                    <select
                      value={formData.division}
                      onChange={(e) =>
                        setFormData({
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
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Service Required *
                    </label>
                    {divisionServices.length > 0 ? (
                      <select
                        value={formData.serviceRequired}
                        onChange={(e) =>
                          setFormData({ ...formData, serviceRequired: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm text-[#102D63] focus:outline-none focus:border-[#102D63]"
                      >
                        <option value="">Select confirmed offering...</option>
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
                        type="text"
                        value={formData.serviceRequired}
                        onChange={(e) =>
                          setFormData({ ...formData, serviceRequired: e.target.value })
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
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                    Project or Service Description *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Estimated Budget (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.estimatedBudget}
                      onChange={(e) =>
                        setFormData({ ...formData, estimatedBudget: e.target.value })
                      }
                      placeholder="e.g. KES 250,000 (Optional)"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1.5">
                      Preferred Contact Method
                    </label>
                    <select
                      value={formData.preferredContact}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredContact: e.target.value })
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
                  Prefer to speak directly with our team regarding an urgent Building &amp;
                  Property or Automotive Solutions requirement? Reach us through our official
                  channels:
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

// ============================================================================
// 8. CONTACT US VIEW
// ============================================================================
function ContactView({ navigateTo }) {
  const [enquiry, setEnquiry] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState(null);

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
            Connect with our team in Ol Joro Orok, Kenya for Building &amp; Property and
            Automotive Solutions enquiries.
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
                    <button
                      type="button"
                      onClick={() => navigateTo('quote')}
                      className="text-[#E20D16] font-bold underline"
                    >
                      Request a Quotation
                    </button>{' '}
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
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={enquiry.name}
                      onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={enquiry.email}
                      onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1">
                      Telephone Number
                    </label>
                    <input
                      type="tel"
                      value={enquiry.phone}
                      onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={enquiry.subject}
                      onChange={(e) => setEnquiry({ ...enquiry, subject: e.target.value })}
                      placeholder="Building & Property / Automotive / General"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-sm focus:outline-none focus:border-[#102D63]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102D63] mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={enquiry.message}
                    onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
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
                  src="https://www.openstreetmap.org/export/embed.html?bbox=36.3100%2C-0.0650%2C36.4100%2C0.0150&layer=mapnik&marker=-0.0250%2C36.3600"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="p-5 text-xs text-gray-600 flex items-center justify-between">
                <span>Area Focus: Ol Joro Orok, Kenya</span>
                <a
                  href="https://www.openstreetmap.org/?mlat=-0.0250&mlon=36.3600#map=13/-0.0250/36.3600"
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

// ============================================================================
// 9. CORPORATE MODALS (PRIVACY, TERMS, SOCIAL CONFIG, FUTURE EXPANSION)
// ============================================================================
function CorporateModal({ type, onClose, socialLinks, setSocialLinks }) {
  const [draftSocials, setDraftSocials] = useState(socialLinks);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveSocials = (e) => {
    e.preventDefault();
    setSocialLinks(draftSocials);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-200">
        <div className="sticky top-0 bg-[#102D63] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {type === 'privacy' && <Lock className="w-4 h-4 text-[#F5B51B]" />}
            {type === 'terms' && <FileText className="w-4 h-4 text-[#F5B51B]" />}
            {type === 'socials' && <ExternalLink className="w-4 h-4 text-[#F5B51B]" />}
            {type === 'roadmap' && <Sparkles className="w-4 h-4 text-[#F5B51B]" />}
            <h3 className="text-base font-bold uppercase tracking-wider">
              {type === 'privacy' && 'Privacy Policy — OUR DESIRE LTD'}
              {type === 'terms' && 'Terms & Conditions — OUR DESIRE LTD'}
              {type === 'socials' && 'Official Social Media Channels'}
              {type === 'roadmap' && 'Modular Expansion Architecture'}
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
                <strong>OUR DESIRE LTD</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
                &ldquo;the Company&rdquo;) respects the privacy of all individual customers,
                businesses, and corporate clients who interact with our website and submit
                enquiries or quotation requests.
              </p>
              <h4 className="font-bold text-[#102D63]">1. Information Collected</h4>
              <p>
                When you submit a quotation request or customer enquiry, we collect only the
                contact and project details you voluntarily provide (such as your name, company
                name, telephone number, email address, and service requirements).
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
                Content presented on this website provides an overview of OUR DESIRE LTD and our
                two divisions: Building &amp; Property and Automotive Solutions. Formal commercial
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

          {type === 'socials' && (
            <form onSubmit={handleSaveSocials} className="space-y-4">
              <p className="text-xs text-gray-600">
                Configure official OUR DESIRE LTD social media profile URLs as they are activated
                by management. Leave blank if a channel is not yet active.
              </p>
              {savedNotice && (
                <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  Social media configuration updated.
                </div>
              )}
              {[
                { key: 'linkedin', label: 'LinkedIn Official URL' },
                { key: 'facebook', label: 'Facebook Official URL' },
                { key: 'instagram', label: 'Instagram Official URL' },
                { key: 'x', label: 'X (Twitter) Official URL' }
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-bold uppercase text-[#102D63] mb-1">
                    {field.label}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={draftSocials[field.key] || ''}
                      onChange={(e) =>
                        setDraftSocials({ ...draftSocials, [field.key]: e.target.value })
                      }
                      placeholder="https://..."
                      className="flex-grow px-3.5 py-2 rounded-lg border border-gray-300 text-sm"
                    />
                    {draftSocials[field.key] && (
                      <a
                        href={draftSocials[field.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-lg bg-gray-100 text-[#102D63] text-xs font-bold inline-flex items-center"
                      >
                        Open
                      </a>
                    )}
                  </div>
                </div>
              ))}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#102D63] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg"
                >
                  Save Links
                </button>
              </div>
            </form>
          )}

          {type === 'roadmap' && (
            <div className="space-y-4">
              <p>
                This platform is engineered with a modular architecture ready to activate
                additional enterprise capabilities as OUR DESIRE LTD expands—without displaying
                fabricated placeholders or unverified records:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FUTURE_MODULES.map((mod) => (
                  <div
                    key={mod.title}
                    className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-2"
                  >
                    <span className="font-bold text-xs text-[#102D63]">{mod.title}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#F5B51B]/25 text-[#102D63] shrink-0">
                      {mod.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}