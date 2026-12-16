import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject } from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface StudyInContrastCarouselProps {
  onSelectProject: (project: FeaturedProject) => void;
}

export const StudyInContrastCarousel: React.FC<
  StudyInContrastCarouselProps
> = ({ onSelectProject }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex(
      (i) => (i - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    );
  const next = () =>
    setActiveIndex((i) => (i + 1) % FEATURED_PROJECTS.length);

  const prevIndex =
    (activeIndex - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
  const nextIndex = (activeIndex + 1) % FEATURED_PROJECTS.length;

  const activeProject = FEATURED_PROJECTS[activeIndex];
  const prevProject = FEATURED_PROJECTS[prevIndex];
  const nextProject = FEATURED_PROJECTS[nextIndex];

  return (
    <section
      id="projects-section"
      className="bg-[#FFFFFF] py-16 md:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 text-center mb-12 md:mb-16">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-3">
          Featured Residences
        </p>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold uppercase tracking-[0.08em] text-[#121212]">
          A Study in Contrast
        </h2>
      </div>

      {/* Peeking Carousel Stage */}
      <div className="relative max-w-[1520px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left Peeking Slide (Desktop) */}
          <button
            type="button"
            onClick={prev}
            aria-label={`Previous project: ${prevProject.title}`}
            className="hidden lg:block lg:col-span-2 h-[420px] xl:h-[500px] rounded-2xl overflow-hidden opacity-45 hover:opacity-75 transition-opacity duration-300 relative cursor-pointer"
          >
            <StoneImage
              src={prevProject.image}
              alt={prevProject.alt}
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-[#FFFFFF]/25" />
          </button>

          {/* Center Active Slide */}
          <div className="lg:col-span-8 relative">
            <div className="relative h-[380px] sm:h-[480px] xl:h-[540px] rounded-2xl overflow-hidden shadow-[0_28px_70px_-20px_rgba(11,11,11,0.22)] border border-[#E9E6E1] group">
              <StoneImage
                src={activeProject.image}
                alt={activeProject.alt}
                objectPosition={activeProject.objectPosition}
                fallbackTitle={activeProject.title}
                className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/15 to-[#0B0B0B]/35" />

              {/* Top Architectural Spec Bar (Clean unboxed typography, no pill clutter) */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-4">
                <div className="bg-[#0B0B0B]/70 backdrop-blur-md border border-[#C9A24B]/30 rounded-lg px-4 py-2">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#F8F6F2] font-normal">
                    {activeProject.metadataLine}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  aria-label="Inspect project specifications"
                  className="w-10 h-10 rounded-full bg-[#0B0B0B]/70 backdrop-blur-md border border-[#C9A24B]/35 flex items-center justify-center text-[#F8F6F2] hover:text-[#E6C77A] hover:border-[#C9A24B] transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#E6C77A] mb-1.5">
                    {activeProject.stoneSpec}
                  </p>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#FFFFFF] mb-1.5">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-[#F8F6F2]/85 font-light hidden sm:block">
                    {activeProject.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="self-start sm:self-end rounded-full border border-[#C9A24B]/70 bg-[#0B0B0B]/60 backdrop-blur-sm px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase text-[#F8F6F2] hover:bg-gold-gradient hover:text-[#0B0B0B] hover:border-transparent transition-all whitespace-nowrap shrink-0"
                >
                  Inspect Case Study
                </button>
              </div>
            </div>
          </div>

          {/* Right Peeking Slide (Desktop) */}
          <button
            type="button"
            onClick={next}
            aria-label={`Next project: ${nextProject.title}`}
            className="hidden lg:block lg:col-span-2 h-[420px] xl:h-[500px] rounded-2xl overflow-hidden opacity-45 hover:opacity-75 transition-opacity duration-300 relative cursor-pointer"
          >
            <StoneImage
              src={nextProject.image}
              alt={nextProject.alt}
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-[#FFFFFF]/25" />
          </button>
        </div>

        {/* Carousel Controls & Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous residence"
            className="w-10 h-10 rounded-full border border-[#E9E6E1] flex items-center justify-center text-[#121212] hover:border-[#C9A24B] hover:text-[#8A6A1F] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Featured projects">
            {FEATURED_PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${proj.title}`}
                onClick={() => setActiveIndex(idx)}
                className="py-2 focus-visible:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-[#8A6A1F]'
                      : 'w-2 bg-[#E9E6E1] hover:bg-[#C9A24B]/60'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next residence"
            className="w-10 h-10 rounded-full border border-[#E9E6E1] flex items-center justify-center text-[#121212] hover:border-[#C9A24B] hover:text-[#8A6A1F] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
