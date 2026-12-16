import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface HeroSlideshowProps {
  onRequestQuote: () => void;
  onViewWork: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  onRequestQuote,
  onViewWork,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="hero-section"
      aria-label="Featured Architectural Stone Gallery"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[100svh] bg-[#0B0B0B] overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Bleed Crossfading Architectural Slides */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div
                className={`w-full h-full ${isActive ? 'animate-ken-burns' : ''}`}
              >
                <StoneImage
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  objectPosition={slide.objectPosition}
                  fallbackTitle={slide.eyebrow}
                  className="w-full h-full"
                />
              </div>
              {/* Measured Gradient Scrim for 4.5:1+ Legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/85 via-[#0B0B0B]/45 to-[#0B0B0B]/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-transparent to-[#0B0B0B]/55" />
            </div>
          );
        })}
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="relative z-20 h-24 sm:h-28" />

      {/* Center-Left Editorial Caption & Primary CTAs */}
      <div className="relative z-20 max-w-[1360px] w-full mx-auto px-5 sm:px-8 my-auto py-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-[1px] bg-[#C9A24B]" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#E6C77A] font-medium">
              {currentSlide.eyebrow}
            </p>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.06] tracking-[-0.01em] text-[#FFFFFF] mb-5">
            {currentSlide.headline}
          </h1>

          <p className="text-base sm:text-lg font-light text-[#F8F6F2]/85 leading-relaxed max-w-xl mb-9">
            {currentSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onRequestQuote}
              className="rounded-full bg-gold-gradient bg-gold-gradient-hover text-[#0B0B0B] px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C77A]"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={onViewWork}
              className="rounded-full border border-[#C9A24B]/80 bg-[#0B0B0B]/35 backdrop-blur-sm text-[#F8F6F2] px-7 py-3.5 text-xs tracking-[0.16em] uppercase font-medium hover:border-[#E6C77A] hover:text-[#E6C77A] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Controls + Glassmorphism Materials Strip */}
      <div className="relative z-20 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pb-6 sm:pb-8 flex flex-col gap-5">
        {/* Slide Navigation Row */}
        <div className="flex items-center justify-between gap-4">
          {/* Quiet Slide Label & Progress Bars */}
          <div className="flex items-center gap-5">
            <span className="text-xs tracking-[0.14em] uppercase text-[#F8F6F2]/80 tabular-nums hidden sm:inline">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => setActiveIndex(idx)}
                  className="py-2 group focus-visible:outline-none"
                >
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-10 bg-[#C9A24B]'
                        : 'w-5 bg-[#F8F6F2]/35 group-hover:bg-[#F8F6F2]/70'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="hidden md:inline text-xs text-[#F8F6F2]/70 tracking-[0.06em]">
              {currentSlide.locationLabel}
            </span>
          </div>

          {/* Minimal Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-[#F8F6F2]/25 bg-[#0B0B0B]/40 backdrop-blur-sm flex items-center justify-center text-[#F8F6F2] hover:border-[#C9A24B] hover:text-[#E6C77A] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-[#F8F6F2]/25 bg-[#0B0B0B]/40 backdrop-blur-sm flex items-center justify-center text-[#F8F6F2] hover:border-[#C9A24B] hover:text-[#E6C77A] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slim Glassmorphism Material Strip + Scroll Indicator */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl sm:rounded-full bg-[#121212]/60 backdrop-blur-md border border-[#C9A24B]/25 px-6 py-3">
          <p className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#F8F6F2]/90 text-center sm:text-left">
            Granite <span className="text-[#C9A24B] mx-2">·</span> Marble{' '}
            <span className="text-[#C9A24B] mx-2">·</span> Quartz{' '}
            <span className="text-[#C9A24B] mx-2">·</span> Quartzite{' '}
            <span className="text-[#C9A24B] mx-2">·</span> Porcelain
          </p>
          <a
            href="#about-section"
            className="hidden sm:inline-flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-[#E6C77A] hover:text-[#FFFFFF] transition-colors"
          >
            <span>Scroll to Explore</span>
            <span className="w-5 h-[1px] bg-[#C9A24B]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
