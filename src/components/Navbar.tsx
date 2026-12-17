import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, LOGO_URL } from '../data/projectsCatalog';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', sectionId: 'services-section' },
  { label: 'Projects', sectionId: 'projects-section' },
  { label: 'About', sectionId: 'about-section' },
  { label: 'FAQs', sectionId: 'faq-section' },
  { label: 'Contact', sectionId: 'contact-section' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0E2C50] text-[#FFFFFF] border-b border-[#A7A6A7]/30 shadow-sm">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo & Name */}
          <button
            type="button"
            onClick={() => handleNav('hero-section')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3C7B6] rounded-sm"
            aria-label="DL Countertops LLC Top"
          >
            <div className="bg-[#FFFFFF] rounded px-1.5 py-1 shrink-0">
              <img
                src={LOGO_URL}
                alt="DL Countertops LLC"
                className="h-9 w-auto object-contain"
              />
            </div>
            <span className="font-serif-luxury text-xl sm:text-[22px] font-semibold tracking-[0.04em] text-[#FFFFFF]">
              DL Countertops LLC
            </span>
          </button>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNav(item.sectionId)}
                className="text-sm font-medium tracking-[0.06em] uppercase text-[#F5F5F3] hover:text-[#D3C7B6] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3C7B6] rounded-sm"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 bg-[#105C97] hover:bg-[#FFFFFF] hover:text-[#0E2C50] text-[#FFFFFF] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase rounded-md border border-[#D3C7B6]/40 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3C7B6]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#A7A6A7]/50 text-[#FFFFFF] hover:border-[#D3C7B6] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#F5F5F3] text-[#111B29] flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between border-b border-[#A7A6A7]/40 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#FFFFFF] rounded border border-[#A7A6A7]/40 p-1">
                <img
                  src={LOGO_URL}
                  alt="DL Countertops LLC"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="font-serif-luxury text-xl font-semibold text-[#0E2C50]">
                DL Countertops LLC
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-md border border-[#A7A6A7]/60 flex items-center justify-center text-[#0E2C50]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNav(item.sectionId)}
                className="text-left font-serif-luxury text-3xl font-semibold text-[#0E2C50] hover:text-[#105C97] transition-colors py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-5 border-t border-[#A7A6A7]/40 flex flex-col gap-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0E2C50] hover:bg-[#105C97] text-[#FFFFFF] py-3.5 px-6 text-xs tracking-[0.12em] uppercase font-medium rounded-md transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D3C7B6]" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => handleNav('contact-section')}
              className="w-full border border-[#0E2C50] text-[#0E2C50] hover:bg-[#0E2C50] hover:text-[#FFFFFF] py-3 px-6 text-xs tracking-[0.12em] uppercase font-medium rounded-md transition-colors"
            >
              Get a Free Estimate
            </button>
          </div>
        </div>
      )}
    </>
  );
};
