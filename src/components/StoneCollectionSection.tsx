import React, { useState } from 'react';
import { STONE_COLLECTION_PANELS, CollectionPanel } from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface StoneCollectionSectionProps {
  onExploreMaterial: (panelName: string) => void;
}

export const StoneCollectionSection: React.FC<StoneCollectionSectionProps> = ({
  onExploreMaterial,
}) => {
  const [activeId, setActiveId] = useState<string>('col-marble');

  return (
    <section
      aria-label="Our Stone Collection"
      className="bg-[#0B0B0B] py-16 md:py-28 lg:py-32 px-5 sm:px-8 border-t border-[#C9A24B]/15"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A24B] font-medium mb-3">
              Curated Quarry Library
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]">
              Our Stone Collection
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F8F6F2]/70 font-light max-w-md leading-relaxed">
            Explore full-height architectural slabs across six signature stone
            categories. Hover or select any slab to inspect specifications.
          </p>
        </div>

        {/* Tall Expanding Vertical Panels (Desktop flex expand, Mobile 2-col grid) */}
        <div className="hidden lg:flex gap-3.5 h-[540px]">
          {STONE_COLLECTION_PANELS.map((panel: CollectionPanel) => {
            const isExpanded = activeId === panel.id;
            return (
              <button
                key={panel.id}
                type="button"
                onMouseEnter={() => setActiveId(panel.id)}
                onFocus={() => setActiveId(panel.id)}
                onClick={() => onExploreMaterial(panel.name)}
                style={{
                  flexGrow: isExpanded ? 2.6 : 1,
                }}
                className="relative h-full rounded-2xl overflow-hidden border border-[#C9A24B]/20 text-left transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] group"
              >
                <StoneImage
                  src={panel.image}
                  alt={panel.alt}
                  objectPosition={panel.objectPosition}
                  fallbackTitle={panel.name}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/35 to-[#0B0B0B]/20'
                      : 'bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/55 to-[#0B0B0B]/40'
                  }`}
                />

                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#E6C77A] tabular-nums">
                    {panel.index}
                  </span>
                  {isExpanded && (
                    <span className="text-[11px] tracking-[0.16em] uppercase text-[#F8F6F2]/80">
                      {panel.originNote}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-6 left-5 right-5">
                  <h3 className="font-serif-luxury text-2xl xl:text-3xl font-semibold text-[#FFFFFF] tracking-[0.03em]">
                    {panel.name}
                  </h3>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-20 opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-xs text-[#F8F6F2]/80 font-light tracking-wide">
                      {panel.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tablet & Mobile Vertical Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {STONE_COLLECTION_PANELS.map((panel) => (
            <button
              key={panel.id}
              type="button"
              onClick={() => onExploreMaterial(panel.name)}
              className="relative h-64 rounded-2xl overflow-hidden border border-[#C9A24B]/20 text-left"
            >
              <StoneImage
                src={panel.image}
                alt={panel.alt}
                objectPosition={panel.objectPosition}
                fallbackTitle={panel.name}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[11px] tracking-[0.18em] text-[#E6C77A] tabular-nums mb-1">
                  {panel.index} · {panel.originNote}
                </p>
                <h3 className="font-serif-luxury text-2xl font-semibold text-[#FFFFFF]">
                  {panel.name}
                </h3>
                <p className="text-xs text-[#F8F6F2]/80 font-light mt-1">
                  {panel.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
