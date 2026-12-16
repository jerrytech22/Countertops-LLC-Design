import React from 'react';
import { SERVICES_LIST } from '../data/stoneCatalog';

interface ServicesSectionProps {
  onBookConsultation: () => void;
}

const ServiceIcon: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    // Architectural compass / drafting square
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="w-10 h-10 text-[#C9A24B]"
        aria-hidden="true"
      >
        <path
          d="M8 32V8H32"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M14 26L28 12"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="28" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M14 14V26H26"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      </svg>
    );
  }
  if (index === 1) {
    // Precision laser / mitered stone angle
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="w-10 h-10 text-[#C9A24B]"
        aria-hidden="true"
      >
        <path
          d="M6 26L20 10L34 26L20 32L6 26Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M20 10V32"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <path
          d="M12 19L28 19"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.7"
        />
      </svg>
    );
  }
  // White-glove monolithic placement
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 text-[#C9A24B]"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="12"
        width="26"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M10 19V30M30 19V30"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M14 24H26"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
    </svg>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onBookConsultation,
}) => {
  return (
    <section
      id="services-section"
      className="bg-ivory-marble py-16 md:py-28 lg:py-32 px-5 sm:px-8 border-b border-[#E9E6E1]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-2">
              End-to-End Atelier Craft
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold uppercase tracking-[0.08em] text-[#121212]">
              Single-Source Precision
            </h2>
          </div>
          <p className="font-script-accent text-3xl sm:text-4xl text-[#8A6A1F]">
            Design · Fabricate · Install
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {SERVICES_LIST.map((service, idx) => (
            <div
              key={service.number}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E9E6E1] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:border-[#C9A24B]/60 hover:shadow-[0_20px_50px_-20px_rgba(11,11,11,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <ServiceIcon index={idx} />
                  <span className="font-serif-luxury text-4xl font-semibold text-[#C9A24B]/80 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <p className="text-[11px] tracking-[0.2em] uppercase text-[#8A6A1F] font-medium mb-2">
                  {service.subtitle}
                </p>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#121212] mb-4">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#5C5954] font-light leading-relaxed mb-7">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E9E6E1]">
                <ul className="space-y-2.5 text-[13px] text-[#121212]/85 font-light">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-3 h-[1px] bg-[#C9A24B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onBookConsultation}
            className="rounded-full border border-[#C9A24B] px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-medium text-[#121212] hover:bg-gold-gradient hover:border-transparent transition-all duration-200 hover:-translate-y-0.5"
          >
            Schedule Trade or Private Consultation
          </button>
        </div>
      </div>
    </section>
  );
};
