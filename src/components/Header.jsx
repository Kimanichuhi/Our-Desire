import React, { useState } from 'react';
import { Menu, X, ArrowRight, ChevronRight } from 'lucide-react';
import { NAV_ITEMS } from '../config/routes.js';
import PageLink from './PageLink.jsx';
import Logo from './Logo.jsx';

export default function Header({ activePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Left: Official Logo */}
          <div className="flex items-center shrink-0">
            <Logo variant="header" />
          </div>

          {/* Center: Horizontal Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 2xl:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <PageLink
                  key={item.id}
                  page={item.id}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                  className={`text-center px-2.5 py-2 rounded-md text-xs font-bold tracking-wider transition-all relative ${
                    isActive
                      ? 'text-[#E20D16]'
                      : 'text-[#102D63] hover:text-[#E20D16] hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#E20D16] rounded-full" />
                  )}
                </PageLink>
              );
            })}
          </nav>

          {/* Right: Highlighted REQUEST A QUOTE CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <PageLink
              page="quote"
              onClick={closeMenu}
              className="text-center hidden sm:inline-flex items-center gap-2 bg-[#E20D16] hover:bg-[#c50b13] text-white font-bold text-xs tracking-wider uppercase px-4 py-3 rounded-lg shadow-md hover:shadow-lg transition-all border-b-2 border-[#102D63]"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
            </PageLink>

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
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <PageLink
                  key={item.id}
                  page={item.id}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold tracking-wider flex items-center justify-between transition-colors ${
                    isActive ? 'bg-[#102D63] text-white' : 'text-[#102D63] hover:bg-gray-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 ${isActive ? 'text-[#F5B51B]' : 'text-gray-400'}`}
                  />
                </PageLink>
              );
            })}

            <div className="pt-3 border-t border-gray-100">
              <PageLink
                page="quote"
                onClick={closeMenu}
                className="text-center w-full flex items-center justify-center gap-2 bg-[#E20D16] text-white font-bold text-sm tracking-wider uppercase px-5 py-3.5 rounded-lg shadow-md"
              >
                <span>REQUEST A QUOTE</span>
                <ArrowRight className="w-4 h-4 text-[#F5B51B]" />
              </PageLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
