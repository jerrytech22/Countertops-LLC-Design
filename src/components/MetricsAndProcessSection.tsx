import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/stoneCatalog';

const STUDIO_METRICS = [
  {
    value: '18+',
    label: 'Years of Craftsmanship',
    detail: 'Serving homeowners, architects, and custom builders since 2008',
  },
  {
    value: '1,450+',
    label: 'Completed Installations',
    detail: 'Kitchens, monolithic vanities, and architectural fireplace walls',
  },
  {
    value: '380+',
    label: 'Full Slabs in Stock',
    detail: 'Curated Italian marble, Brazilian quartzite, granite, and porcelain',
  },
  {
    value: '99.4%',
    label: 'Client Satisfaction',
    detail: 'Verified across post-install tolerances and white-glove reviews',
  },
];

export const MetricsAndProcessSection: React.FC = () => {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);
  const activeStep = PROCESS_STEPS[selectedStepIndex];

  return (
    <>
      {/* Section 8: Why Choose Us — Black Marble Metrics */}
      <section
        aria-label="Studio Milestones"
        className="bg-black-marble py-16 md:py-24 px-5 sm:px-8 border-y border-[#C9A24B]/20"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12 md:mb-16">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A24B] font-medium mb-3">
              Architectural Provenance
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]">
              Measured in Millimeters &amp; Decades
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {STUDIO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-t border-[#C9A24B]/30 pt-6 text-center lg:text-left"
              >
                <p className="font-serif-luxury text-5xl sm:text-6xl font-semibold text-gold-gradient tabular-nums mb-2">
                  {metric.value}
                </p>
                <h3 className="text-xs tracking-[0.18em] uppercase text-[#FFFFFF] font-medium mb-2">
                  {metric.label}
                </h3>
                <p className="text-sm text-[#F8F6F2]/65 font-light leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: 5-Step Horizontal Process Timeline */}
      <section
        id="process-section"
        className="bg-[#FFFFFF] py-16 md:py-28 lg:py-32 px-5 sm:px-8"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-3">
                From Quarry to Residence
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold uppercase tracking-[0.08em] text-[#121212]">
                Our 5-Step Process
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5C5954] font-light max-w-md">
              A predictable 12-business-day workflow from laser site survey to
              final stone sealing.
            </p>
          </div>

          {/* Horizontal Timeline Track */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-10 right-10 h-[1px] bg-[#E9E6E1]"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === selectedStepIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setSelectedStepIndex(idx)}
                    className={`group text-left relative flex flex-col pt-1 pb-6 px-5 rounded-2xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] ${
                      isActive
                        ? 'bg-[#F8F6F2] border-[#C9A24B]'
                        : 'bg-[#FFFFFF] border-[#E9E6E1] hover:border-[#C9A24B]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mt-4 mb-4">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-serif-luxury text-lg font-semibold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-gold-gradient text-[#0B0B0B]'
                            : 'bg-[#F8F6F2] text-[#8A6A1F] border border-[#E9E6E1]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="text-[11px] tracking-[0.14em] uppercase text-[#5C5954] tabular-nums">
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#121212] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5954] font-light leading-relaxed">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Summary Strip */}
          <div className="mt-8 rounded-2xl bg-[#F8F6F2] border border-[#E9E6E1] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xs tracking-[0.2em] uppercase text-[#8A6A1F] font-medium tabular-nums">
                Stage {activeStep.number}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">
                ·
              </span>
              <p className="font-serif-luxury text-xl font-semibold text-[#121212]">
                {activeStep.title}
              </p>
            </div>
            <p className="text-sm text-[#5C5954] font-light">
              {activeStep.description}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
