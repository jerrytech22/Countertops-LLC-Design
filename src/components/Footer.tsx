import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { COMPANY_INFO, LOGO_URL } from '../data/projectsCatalog';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0E2C50] text-[#F5F5F3] border-t border-[#105C97]/50 pt-12 pb-8 px-5 sm:px-8">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10">
        {/* Brand & Summary */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="bg-[#FFFFFF] rounded-md p-1.5 shrink-0">
              <img
                src={LOGO_URL}
                alt="DL Countertops LLC"
                className="h-11 w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-serif-luxury text-2xl font-semibold text-[#FFFFFF]">
                {COMPANY_INFO.name}
              </p>
              <p className="text-xs text-[#D3C7B6]">
                {COMPANY_INFO.location} · {COMPANY_INFO.serviceArea}
              </p>
            </div>
          </div>
          <p className="text-sm text-[#F5F5F3]/85 leading-relaxed max-w-md mb-4">
            {COMPANY_INFO.footerSummary}
          </p>
          <a
            href={COMPANY_INFO.phoneHref}
            className="text-sm font-medium text-[#D3C7B6] hover:text-[#FFFFFF] transition-colors tabular-nums"
          >
            Call 24/7: {COMPANY_INFO.phoneDisplay}
          </a>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-3">
          <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D3C7B6] mb-3.5">
            Quick Links
          </p>
          <nav
            aria-label="Footer Navigation"
            className="flex flex-col items-start gap-2.5 text-sm text-[#F5F5F3]/90"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('services-section')}
              className="hover:text-[#D3C7B6] transition-colors"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('projects-section')}
              className="hover:text-[#D3C7B6] transition-colors"
            >
              Recent Work
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('about-section')}
              className="hover:text-[#D3C7B6] transition-colors"
            >
              About DL Countertops
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('faq-section')}
              className="hover:text-[#D3C7B6] transition-colors"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('contact-section')}
              className="hover:text-[#D3C7B6] transition-colors"
            >
              Get a Free Estimate
            </button>
          </nav>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D3C7B6] mb-2">
            Newsletter
          </p>
          <p className="text-sm text-[#F5F5F3]/85 leading-relaxed mb-4">
            {COMPANY_INFO.newsletterCopy}
          </p>

          {subscribed ? (
            <div className="bg-[#111B29]/55 border border-[#D3C7B6]/40 rounded-md px-4 py-3 text-sm text-[#D3C7B6] flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>Subscribed to DL Countertops LLC updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <label htmlFor="dl-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="dl-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 rounded-md bg-[#111B29]/60 border border-[#A7A6A7]/45 px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#A7A6A7] focus:outline-none focus:border-[#D3C7B6]"
              />
              <button
                type="submit"
                className="bg-[#105C97] hover:bg-[#D3C7B6] hover:text-[#0E2C50] text-[#FFFFFF] px-5 py-2.5 text-xs font-medium tracking-[0.1em] uppercase rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto pt-5 border-t border-[#A7A6A7]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A7A6A7]">
        <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
        <p className="text-[#D3C7B6]">
          Fabrication &amp; Installation · Demolition · Remnant Sales
        </p>
      </div>
    </footer>
  );
};
