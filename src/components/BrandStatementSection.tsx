import React from 'react';
import {
  IMG_GRANITE_DETAIL,
  IMG_PORCELAIN_MONOLITH,
  SUPPLIED_LOGO_URL,
} from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface BrandStatementSectionProps {
  onEnquire: () => void;
}

export const BrandStatementSection: React.FC<BrandStatementSectionProps> = ({
  onEnquire,
}) => {
  return (
    <section
      id="about-section"
      className="bg-ivory-marble py-16 md:py-28 lg:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Two Offset Rounded Images */}
        <div className="lg:col-span-6 relative">
          <div className="grid grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="col-span-7 pt-8 sm:pt-12">
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,11,11,0.16)] border border-[#E9E6E1] aspect-[3/4]">
                <StoneImage
                  src={IMG_PORCELAIN_MONOLITH}
                  alt="Sculptural stone vanity monolith crafted in natural travertine"
                  className="w-full h-full transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-5">
              <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(11,11,11,0.14)] border border-[#E9E6E1] aspect-[4/5]">
                <StoneImage
                  src={IMG_GRANITE_DETAIL}
                  alt="Precision mitered black and gold veined granite countertop edge"
                  className="w-full h-full transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Client Supplied Crest Seal on Ivory Plaque */}
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E9E6E1] p-4 shadow-sm flex items-center justify-center">
                <img
                  src={SUPPLIED_LOGO_URL}
                  alt="DL Countertops LLC Official Crest"
                  className="w-full max-w-[185px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Statement */}
        <div className="lg:col-span-6 lg:pl-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-[1px] bg-[#C9A24B]" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#8A6A1F] font-medium">
              The DL Countertops Experience
            </p>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] text-[#121212] mb-6">
            Crafted in Stone. Designed for Life.
          </h2>

          <p className="text-base sm:text-[17px] text-[#5C5954] font-light leading-[1.75] mb-6 max-w-xl">
            Every slab holds millions of years of geological quietude. At DL
            Countertops LLC, we partner with discerning homeowners, interior
            designers, and architectural builders to source singular stone
            blocks and transform them into enduring architectural centerpieces.
          </p>

          <p className="text-[15px] text-[#5C5954] font-light leading-[1.75] mb-9 max-w-xl">
            From hand-selecting bookmatched marble in our private gallery to
            5-axis CNC miter joinery and white-glove placement, every surface
            is calibrated to the architecture of your room.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onEnquire}
              className="rounded-full bg-[#0B0B0B] text-[#F8F6F2] border border-[#C9A24B]/60 px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-medium hover:bg-gold-gradient hover:text-[#0B0B0B] hover:border-transparent transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Enquire About Your Project
            </button>
            <span className="font-script-accent text-3xl text-[#8A6A1F]">
              Design · Fabricate · Install
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
