import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MATERIALS_SHOWCASE, MaterialItem } from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface MaterialsGridSectionProps {
  onSelectMaterial: (material: MaterialItem) => void;
}

export const MaterialsGridSection: React.FC<MaterialsGridSectionProps> = ({
  onSelectMaterial,
}) => {
  // Organize into 3 staggered editorial columns matching the inspiration layout:
  // Col 1: Granite (title-top) + Quartz (title-top / overlay-bottom)
  // Col 2: Marble (tall center overlay) + Porcelain (overlay-bottom)
  // Col 3: Quartzite (title-top) + Custom Work (overlay-top)
  const [granite, marble, quartz, quartzite, porcelain, customWork] =
    MATERIALS_SHOWCASE;

  const renderCard = (item: MaterialItem, tall?: boolean) => {
    if (item.cardVariant === 'title-top') {
      return (
        <article
          key={item.id}
          onClick={() => onSelectMaterial(item)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectMaterial(item);
            }
          }}
          className="group cursor-pointer flex flex-col gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded-2xl p-1"
        >
          <div className="px-1">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-serif-luxury text-2xl sm:text-[28px] font-semibold uppercase tracking-[0.06em] text-[#121212]">
                {item.name}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[#8A6A1F] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            <div className="h-[1.5px] w-0 group-hover:w-16 bg-gold-gradient transition-all duration-300 mt-1.5 mb-3" />
            <p className="text-sm text-[#5C5954] font-light leading-relaxed">
              {item.shortDesc}
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#E9E6E1] aspect-[4/3] bg-[#121212]">
            <StoneImage
              src={item.image}
              alt={item.alt}
              objectPosition={item.objectPosition}
              fallbackTitle={item.name}
              className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </article>
      );
    }

    const isTopOverlay = item.cardVariant === 'overlay-top';

    return (
      <article
        key={item.id}
        onClick={() => onSelectMaterial(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectMaterial(item);
          }
        }}
        className={`group cursor-pointer relative rounded-2xl overflow-hidden border border-[#E9E6E1] bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] ${
          tall ? 'aspect-[3/4] md:aspect-[4/5]' : 'aspect-[4/3]'
        }`}
      >
        <StoneImage
          src={item.image}
          alt={item.alt}
          objectPosition={item.objectPosition}
          fallbackTitle={item.name}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Measured Gradient Scrim */}
        <div
          className={`absolute inset-0 ${
            isTopOverlay
              ? 'bg-gradient-to-b from-[#0B0B0B]/85 via-[#0B0B0B]/35 to-transparent'
              : 'bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/35 to-transparent'
          }`}
        />

        <div
          className={`absolute left-0 right-0 p-6 sm:p-7 ${
            isTopOverlay ? 'top-0' : 'bottom-0'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif-luxury text-2xl sm:text-[28px] font-semibold uppercase tracking-[0.06em] text-[#FFFFFF]">
              {item.name}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-[#E6C77A] opacity-75 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="h-[1.5px] w-8 group-hover:w-20 bg-gold-gradient transition-all duration-300 mt-1.5 mb-2.5" />
          <p className="text-sm text-[#F8F6F2]/85 font-light leading-relaxed max-w-sm">
            {item.shortDesc}
          </p>
        </div>
      </article>
    );
  };

  return (
    <section
      id="materials-section"
      className="bg-[#FFFFFF] py-16 md:py-28 lg:py-32 px-5 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-3">
            Architectural Surfaces
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold uppercase tracking-[0.08em] text-[#121212] mb-4">
            Luxury Begins With Material
          </h2>
          <div className="gold-hairline w-28 mx-auto" />
        </div>

        {/* 3-Column Staggered Editorial Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-start">
          {/* Column 1 */}
          <div className="flex flex-col gap-8 md:pt-8">
            {renderCard(granite)}
            {renderCard(quartz)}
          </div>

          {/* Column 2 (Elevated Center Showcase) */}
          <div className="flex flex-col gap-8">
            {renderCard(marble, true)}
            {renderCard(porcelain)}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-8 md:pt-8">
            {renderCard(quartzite)}
            {renderCard(customWork)}
          </div>
        </div>
      </div>
    </section>
  );
};
