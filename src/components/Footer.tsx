import React from 'react';
import { MessageCircle, MapPin, Phone, Clock, Layers } from 'lucide-react';
import { getPublicAssetUrl, PageView, SUPPLIED_LOGO_URL } from '../data/stoneCatalog';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenDesignSystem: () => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenDesignSystem,
  onOpenQuote,
}) => {
  return (
    <>
      <footer className="bg-[#0B0B0B] text-[#F8F6F2] pt-16 pb-10 px-5 sm:px-8 border-t border-[#C9A24B]/20">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <div className="inline-block bg-[#FFFFFF] rounded-xl p-3 border border-[#C9A24B]/30 mb-5">
                <img
                  src={SUPPLIED_LOGO_URL}
                  alt="DL Countertops LLC"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <p className="font-script-accent text-2xl text-[#E6C77A] mb-3">
                Design · Fabricate · Install
              </p>
              <p className="text-sm text-[#F8F6F2]/65 font-light leading-relaxed max-w-sm">
                Granite, Marble, Quartz, Quartzite, and Porcelain surfaces
                crafted for residential sanctuaries and architectural spaces.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-[#C9A24B] font-medium mb-4">
                Studio Pages
              </h3>
              <ul className="space-y-2.5 text-sm font-light text-[#F8F6F2]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'hero-section')}
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    Home Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about', 'about-section')}
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    About Studio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('materials', 'materials-section')}
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    Materials Library
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('gallery', 'projects-section')}
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    Project Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', 'services-section')}
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    Services &amp; CNC
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', 'quote-section')}
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    Contact &amp; Showroom
                  </button>
                </li>
              </ul>
            </div>

            {/* Services & Materials */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-[#C9A24B] font-medium mb-4">
                Craft &amp; Surfaces
              </h3>
              <ul className="space-y-2.5 text-sm font-light text-[#F8F6F2]/75">
                <li>Bookmatched Waterfall Islands</li>
                <li>Monolithic Stone Vanities</li>
                <li>5-Axis CNC &amp; Laser Templating</li>
                <li>Full-Height Stone Backsplashes</li>
                <li>Fireplace &amp; Hearth Architectural Slabs</li>
              </ul>
            </div>

            {/* Contact & Hours */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-[#C9A24B] font-medium mb-4">
                Showroom &amp; Hours
              </h3>
              <div className="flex items-start gap-3 text-sm font-light text-[#F8F6F2]/75">
                <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                <span>740 Stone Atelier Way, Suite 100 · Private Slab Gallery</span>
              </div>
              <div className="flex items-start gap-3 text-sm font-light text-[#F8F6F2]/75">
                <Phone className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                <span>(555) 284-9100 · conciergedesk@dlcountertops.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm font-light text-[#F8F6F2]/75">
                <Clock className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                <span>
                  Mon–Fri: 8:30 AM – 6:00 PM
                  <br />
                  Sat: 9:30 AM – 4:00 PM (Sun by Appt)
                </span>
              </div>
            </div>
          </div>

          <div className="gold-hairline mb-7" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F6F2]/55 font-light">
            <p>© {new Date().getFullYear()} DL Countertops LLC. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={getPublicAssetUrl('dl-countertops-elementor-template.json')}
                download="dl-countertops-elementor-template.json"
                className="inline-flex items-center gap-1.5 text-[#E6C77A] hover:text-[#FFFFFF] transition-colors"
              >
                <span>Download Elementor .JSON</span>
              </a>
              <button
                type="button"
                onClick={onOpenDesignSystem}
                className="inline-flex items-center gap-1.5 text-[#F8F6F2]/80 hover:text-[#E6C77A] transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Design System &amp; WP Guide</span>
              </button>
              <a
                href="#quote-section"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenQuote();
                }}
                className="hover:text-[#E6C77A] transition-colors"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp / Concierge Button (48px circle, <15% mobile sticky cap) */}
      <button
        type="button"
        onClick={onOpenQuote}
        aria-label="Message DL Countertops Concierge"
        title="Concierge & WhatsApp Consultation"
        className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#0B0B0B] border border-[#C9A24B] text-[#E6C77A] shadow-[0_12px_30px_rgba(0,0,0,0.45)] flex items-center justify-center hover:bg-gold-gradient hover:text-[#0B0B0B] hover:border-transparent transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C77A]"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </>
  );
};
