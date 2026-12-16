import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageView } from '../data/stoneCatalog';

interface NavbarProps {
  activePage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenQuote: () => void;
}

const NAV_ITEMS: { label: string; page: PageView; sectionId?: string }[] = [
  { label: 'Materials', page: 'materials', sectionId: 'materials-section' },
  { label: 'Gallery', page: 'gallery', sectionId: 'projects-section' },
  { label: 'Services', page: 'services', sectionId: 'services-section' },
  { label: 'About', page: 'about', sectionId: 'about-section' },
  { label: 'Contact', page: 'contact', sectionId: 'quote-section' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenQuote,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const isSolid = scrolled || activePage !== 'home';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isSolid
            ? 'bg-[#0B0B0B]/92 backdrop-blur-md border-b border-[#C9A24B]/20 py-3.5'
            : 'bg-gradient-to-b from-[#0B0B0B]/75 via-[#0B0B0B]/35 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'hero-section')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded-sm"
            aria-label="DL Countertops LLC Home"
          >
            <svg
              viewBox="0 0 36 36"
              className="w-8 h-8 shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="dlGoldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6C77A" />
                  <stop offset="50%" stopColor="#C9A24B" />
                  <stop offset="100%" stopColor="#8A6A1F" />
                </linearGradient>
              </defs>
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="4"
                fill="#121212"
                stroke="url(#dlGoldGrad)"
                strokeWidth="1.2"
              />
              <text
                x="18"
                y="23"
                textAnchor="middle"
                fill="url(#dlGoldGrad)"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '15px',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                DL
              </text>
              <path
                d="M5 27 Q 18 18 31 11"
                fill="none"
                stroke="url(#dlGoldGrad)"
                strokeWidth="1"
                opacity="0.8"
              />
            </svg>
            <span className="font-serif-luxury text-lg sm:text-xl font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] group-hover:text-[#E6C77A] transition-colors">
              DL Countertops
            </span>
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.sectionId)}
                  className={`relative text-[13px] tracking-[0.14em] uppercase font-normal whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] ${
                    isActive
                      ? 'text-[#E6C77A]'
                      : 'text-[#F8F6F2]/85 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#C9A24B] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenQuote}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#C9A24B] px-5 py-2.5 text-[12px] tracking-[0.14em] uppercase font-medium text-[#E6C77A] hover:bg-gold-gradient hover:text-[#0B0B0B] hover:border-transparent transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C77A]"
            >
              Get a Free Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C9A24B]/40 text-[#F8F6F2] hover:border-[#C9A24B] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Black Mobile Overlay Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif-luxury text-xl tracking-[0.1em] uppercase text-[#E6C77A]">
              DL Countertops LLC
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border border-[#C9A24B]/40 flex items-center justify-center text-[#F8F6F2] hover:border-[#C9A24B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'hero-section')}
              className="text-left font-serif-luxury text-3xl text-[#F8F6F2] hover:text-[#C9A24B] transition-colors py-1"
            >
              Home Gallery
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                className="text-left font-serif-luxury text-3xl text-[#F8F6F2] hover:text-[#C9A24B] transition-colors py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-[#C9A24B]/20 flex flex-col gap-4">
            <p className="font-script-accent text-2xl text-[#C9A24B]">
              Design · Fabricate · Install
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full rounded-full bg-gold-gradient text-[#0B0B0B] py-3.5 px-6 text-xs tracking-[0.16em] uppercase font-medium"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      )}
    </>
  );
};
