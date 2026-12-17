import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_CAROUSEL_SLIDES,
  LOGO_URL,
  QUOTE_HIGHLIGHTS,
} from '../data/projectsCatalog';
import { StoneImage } from './StoneImage';

interface HeroSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

const HIGHLIGHT_ICONS = [ShieldCheck, Zap, Clock];
const AUTOPLAY_INTERVAL_MS = 4000;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToSection,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HERO_CAROUSEL_SLIDES.length;

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slideCount);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrev = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slideCount);
  };

  const activeSlide = HERO_CAROUSEL_SLIDES[activeSlideIndex];

  return (
    <section
      id="hero-section"
      className="bg-[#F5F5F3] border-b border-[#A7A6A7]/40 pt-10 pb-12 sm:pt-14 sm:pb-16 px-5 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Logo, Eyebrow, Headline, CTAs */}
          <div className="lg:col-span-5">
            <div className="inline-block bg-[#FFFFFF] border border-[#A7A6A7]/45 rounded-md p-3 shadow-sm mb-5">
              <img
                src={LOGO_URL}
                alt="DL Countertops LLC Logo — Granite, Marble, Quartz, Quartzite, Porcelain"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </div>

            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#105C97] mb-2">
              {COMPANY_INFO.eyebrow}
            </p>

            <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#0E2C50] tracking-[-0.015em] leading-[1.08] mb-4">
              {COMPANY_INFO.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#111B29] leading-relaxed mb-7 max-w-xl">
              {COMPANY_INFO.heroSubtext}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onScrollToSection('contact-section')}
                className="inline-flex items-center gap-2 bg-[#0E2C50] hover:bg-[#105C97] text-[#FFFFFF] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase rounded-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#105C97]"
              >
                <span>Get a Free Estimate</span>
                <ArrowRight className="w-4 h-4 text-[#D3C7B6]" />
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('services-section')}
                className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#A7A6A7] hover:border-[#105C97] text-[#0E2C50] hover:text-[#105C97] px-5 py-3.5 text-xs font-medium tracking-[0.1em] uppercase rounded-md transition-colors duration-200"
              >
                <span>Our Services</span>
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#105C97] hover:text-[#0E2C50] transition-colors py-1"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Auto-Playing Project Carousel */}
          <div className="lg:col-span-7">
            <figure
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="bg-[#FFFFFF] border border-[#A7A6A7]/45 rounded-lg p-2.5 shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0E2C50]/10 group">
                {HERO_CAROUSEL_SLIDES.map((slide, index) => {
                  const isActive = index === activeSlideIndex;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        isActive
                          ? 'opacity-100 z-10'
                          : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <StoneImage
                        src={slide.src}
                        alt={slide.alt}
                        objectPosition={slide.objectPosition}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}

                {/* Top Category & Slide Counter Badge */}
                <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="bg-[#0E2C50]/85 backdrop-blur-sm text-[#FFFFFF] text-[10px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm">
                    {activeSlide.categoryTag}
                  </span>
                  <span className="bg-[#FFFFFF]/90 backdrop-blur-sm text-[#0E2C50] text-[11px] font-medium tabular-nums px-2.5 py-1 rounded-sm border border-[#A7A6A7]/40">
                    {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                    {String(slideCount).padStart(2, '0')}
                  </span>
                </div>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#FFFFFF]/90 hover:bg-[#0E2C50] text-[#0E2C50] hover:text-[#FFFFFF] border border-[#A7A6A7]/50 flex items-center justify-center shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#105C97]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#FFFFFF]/90 hover:bg-[#0E2C50] text-[#0E2C50] hover:text-[#FFFFFF] border border-[#A7A6A7]/50 flex items-center justify-center shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#105C97]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Bottom Dot Indicators */}
                <div
                  role="tablist"
                  aria-label="Featured projects carousel slides"
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-[#0E2C50]/75 backdrop-blur-sm px-3 py-1.5 rounded-full"
                >
                  {HERO_CAROUSEL_SLIDES.map((slide, index) => {
                    const isActive = index === activeSlideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View slide ${index + 1}: ${slide.caption}`}
                        onClick={() => setActiveSlideIndex(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-6 bg-[#D3C7B6]'
                            : 'w-2 bg-[#FFFFFF]/55 hover:bg-[#FFFFFF]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <figcaption className="pt-2.5 px-1 flex flex-wrap items-center justify-between gap-3 text-xs text-[#111B29]/75">
                <span className="font-medium text-[#111B29]">
                  {activeSlide.caption}
                </span>
                <span className="whitespace-nowrap font-medium text-[#0E2C50]">
                  {COMPANY_INFO.location} · {COMPANY_INFO.serviceArea}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Quote & Trust Highlights Bar */}
        <div className="mt-10 sm:mt-12 bg-[#FFFFFF] border border-[#A7A6A7]/45 rounded-lg p-5 sm:p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#A7A6A7]/35 pb-4 mb-5">
            <h2 className="font-serif-luxury text-2xl font-semibold text-[#0E2C50]">
              Get a Quote for Your Countertop Project
            </h2>
            <a
              href={COMPANY_INFO.phoneHref}
              className="text-xs font-medium tracking-[0.12em] uppercase text-[#105C97] hover:text-[#0E2C50] transition-colors"
            >
              Call 24/7: {COMPANY_INFO.phoneDisplay}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUOTE_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx];
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/45 text-[#0E2C50] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#105C97]" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-semibold text-[#0E2C50] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#111B29]/80 leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
