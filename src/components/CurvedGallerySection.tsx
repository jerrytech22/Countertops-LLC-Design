import React from 'react';
import { CURVED_GALLERY_ITEMS } from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface CurvedGallerySectionProps {
  onStartProject: () => void;
  onOpenGalleryPage: () => void;
}

export const CurvedGallerySection: React.FC<CurvedGallerySectionProps> = ({
  onStartProject,
  onOpenGalleryPage,
}) => {
  return (
    <section
      aria-label="Curated Architectural Gallery"
      className="bg-ivory-marble py-16 md:py-28 overflow-hidden relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 text-center mb-10 md:mb-14 relative z-20">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-3">
          Bespoke Residential Portfolio
        </p>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#121212] mb-6">
          Surfaces That Anchor the Room
        </h2>
        <button
          type="button"
          onClick={onStartProject}
          className="rounded-full bg-[#0B0B0B] text-[#FFFFFF] px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-medium hover:bg-gold-gradient hover:text-[#0B0B0B] transition-all duration-200 hover:-translate-y-0.5 shadow-md"
        >
          Start Your Project
        </button>
      </div>

      {/* Panoramic Concave Arched Strip inspired by Screenshot #4 */}
      <div className="relative max-w-[1560px] mx-auto px-3 sm:px-6">
        {/* Top subtle concave ivory curve overlay on desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[112%] h-24 rounded-[100%] bg-[#F8F6F2] z-10"
        />
        {/* Bottom subtle convex ivory curve overlay on desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 w-[112%] h-24 rounded-[100%] bg-[#F8F6F2] z-10"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {CURVED_GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={onOpenGalleryPage}
              className={`group relative overflow-hidden rounded-xl md:rounded-lg aspect-[3/4] md:aspect-[4/5] bg-[#121212] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <StoneImage
                src={item.image}
                alt={item.alt}
                objectPosition={item.objectPosition}
                fallbackTitle={item.title}
                className="w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 pb-2 md:pb-5">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#E6C77A] mb-0.5">
                  {item.material}
                </p>
                <p className="font-serif-luxury text-lg text-[#FFFFFF] leading-tight">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
