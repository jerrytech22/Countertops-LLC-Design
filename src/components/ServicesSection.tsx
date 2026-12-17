import React from 'react';
import { ArrowRight, Hammer, Layers, Sparkles } from 'lucide-react';
import {
  CORE_SERVICES,
  FABRICATION_SPACES,
  ProjectCategory,
} from '../data/projectsCatalog';
import { StoneImage } from './StoneImage';

interface ServicesSectionProps {
  onViewCategoryProjects: (category: ProjectCategory) => void;
  onRequestEstimateForSpace: (spaceTitle: string) => void;
}

const SERVICE_ICONS = [Layers, Hammer, Sparkles];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onViewCategoryProjects,
  onRequestEstimateForSpace,
}) => {
  return (
    <>
      {/* What We Offer — 3 Core Services with Matched Photographs */}
      <section
        id="services-section"
        className="bg-[#FFFFFF] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#A7A6A7]/40"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#105C97] mb-2">
              What We Offer
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#0E2C50] mb-3">
              Complete Countertop Solutions Available
            </h2>
            <p className="text-base text-[#111B29]/80 leading-relaxed">
              Explore how DL Countertops LLC helps enhance your spaces with
              practical solutions, professional craftsmanship, and a commitment
              to customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx];
              return (
                <article
                  key={service.id}
                  className="group bg-[#F5F5F3] border border-[#A7A6A7]/45 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#105C97] transition-colors duration-200 shadow-sm"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E2C50]/10 border-b border-[#A7A6A7]/30">
                      <StoneImage
                        src={service.image}
                        alt={service.alt}
                        objectPosition={service.objectPosition}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 w-9 h-9 rounded-md bg-[#0E2C50]/90 text-[#D3C7B6] flex items-center justify-center shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="p-6 pb-4">
                      <h3 className="font-serif-luxury text-2xl font-semibold text-[#0E2C50] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#111B29]/85 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onRequestEstimateForSpace(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] uppercase text-[#105C97] hover:text-[#0E2C50] transition-colors"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fabrication & Installation — 9 Application Spaces with Heading-Matched Photographs */}
      <section className="bg-[#F5F5F3] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#A7A6A7]/40">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#105C97] mb-2">
                Fabrication &amp; Installation
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#0E2C50] mb-3">
                Quality Craftsmanship, Lasting Results
              </h2>
              <p className="text-base text-[#111B29]/80 leading-relaxed">
                We provide countertop fabrication and installation with careful
                attention to your project requirements, helping you move from
                initial planning to a finished result with confidence.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onRequestEstimateForSpace('Fabrication & Installation')
              }
              className="inline-flex items-center gap-2 bg-[#0E2C50] hover:bg-[#105C97] text-[#FFFFFF] px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase rounded-md transition-colors self-start lg:self-auto shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 text-[#D3C7B6]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {FABRICATION_SPACES.map((space, index) => (
              <article
                key={space.id}
                className="group bg-[#FFFFFF] border border-[#A7A6A7]/45 rounded-lg overflow-hidden flex flex-col hover:border-[#105C97] transition-colors duration-200 shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E2C50]/10 border-b border-[#A7A6A7]/30">
                  <StoneImage
                    src={space.image}
                    alt={space.alt}
                    objectPosition={space.objectPosition}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#0E2C50]/85 backdrop-blur-sm text-[#D3C7B6] text-[10px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#0E2C50] mb-2">
                      {space.title}
                    </h3>
                    <p className="text-sm text-[#111B29]/80 leading-relaxed">
                      {space.description}
                    </p>
                  </div>

                  {space.portfolioCategory ? (
                    <button
                      type="button"
                      onClick={() =>
                        onViewCategoryProjects(space.portfolioCategory!)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase text-[#105C97] hover:text-[#0E2C50] transition-colors self-start"
                    >
                      <span>View {space.portfolioCategory}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRequestEstimateForSpace(space.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase text-[#105C97] hover:text-[#0E2C50] transition-colors self-start"
                    >
                      <span>Ask About This Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
