import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ROUTES } from './config/routes.js';
import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import LegalModal from './components/LegalModal.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Division from './pages/Division.jsx';
import WhyChooseUs from './pages/WhyChooseUs.jsx';
import Quote from './pages/Quote.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { pathname } = useLocation();
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | null

  // Trailing slashes still match a route, so ignore them here too
  const currentPath = pathname.replace(/\/+$/, '') || '/';
  const activePage = Object.keys(ROUTES).find((id) => ROUTES[id].path === currentPath);

  useEffect(() => {
    const route = ROUTES[activePage];
    document.title = route ? route.title : 'Page Not Found | OUR DESIRE LTD';
    if (route) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', route.description);
    }
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div
      style={{ fontFamily: "'Josefin Sans', sans-serif" }}
      className="min-h-screen flex flex-col bg-white text-[#102D63] selection:bg-[#F5B51B] selection:text-[#102D63]"
    >
      <TopBar />
      <Header activePage={activePage} />

      <main className="flex-grow">
        <Routes>
          <Route path={ROUTES.home.path} element={<Home />} />
          <Route path={ROUTES.about.path} element={<About />} />
          <Route path={ROUTES.services.path} element={<Services />} />
          <Route path={ROUTES.building.path} element={<Division divisionKey="building" />} />
          <Route path={ROUTES.automotive.path} element={<Division divisionKey="automotive" />} />
          <Route path={ROUTES.why.path} element={<WhyChooseUs />} />
          <Route path={ROUTES.quote.path} element={<Quote />} />
          <Route path={ROUTES.contact.path} element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer onOpenLegal={setLegalModal} />
      {legalModal && <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />}
    </div>
  );
}
