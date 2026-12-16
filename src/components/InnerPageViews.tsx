import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  IMG_CALACATTA_KITCHEN,
  IMG_SLAB_GALLERY,
  MATERIALS_SHOWCASE,
  MaterialItem,
  PageView,
} from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';
import { ServicesSection } from './ServicesSection';
import { MetricsAndProcessSection } from './MetricsAndProcessSection';
import { TestimonialsAndQuoteSection } from './TestimonialsAndQuoteSection';

interface InnerPageViewsProps {
  activePage: Exclude<PageView, 'home'>;
  onBackHome: () => void;
  onSelectMaterial: (m: MaterialItem) => void;
  onSelectProject: (p: FeaturedProject) => void;
  onRequestQuote: (material?: string) => void;
}

export const InnerPageViews: React.FC<InnerPageViewsProps> = ({
  activePage,
  onBackHome,
  onSelectMaterial,
  onSelectProject,
  onRequestQuote,
}) => {
  const [materialFilter, setMaterialFilter] = useState<string>('All');
  const [galleryFilter, setGalleryFilter] = useState<string>('All');

  const filteredMaterials =
    materialFilter === 'All'
      ? MATERIALS_SHOWCASE
      : MATERIALS_SHOWCASE.filter(
          (m) => m.name.toLowerCase() === materialFilter.toLowerCase()
        );

  const filteredProjects =
    galleryFilter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) =>
          p.metadataLine.toLowerCase().includes(galleryFilter.toLowerCase())
        );

  return (
    <div className="pt-20 bg-[#F8F6F2]">
      {/* Consistent Sub-Page Editorial Banner */}
      <section className="bg-black-marble py-14 md:py-20 px-5 sm:px-8 border-b border-[#C9A24B]/20">
        <div className="max-w-[1280px] mx-auto">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#E6C77A] hover:text-[#FFFFFF] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Full Homepage Gallery</span>
          </button>

          <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A24B] font-medium mb-2">
            DL Countertops LLC · {activePage}
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-semibold text-[#FFFFFF] capitalize">
            {activePage === 'materials' && 'Curated Stone Library'}
            {activePage === 'gallery' && 'Architectural Project Archive'}
            {activePage === 'services' && 'Design, Fabrication & Installation'}
            {activePage === 'about' && 'The DL Countertops Studio'}
            {activePage === 'contact' && 'Private Showroom & Consultation'}
          </h1>
        </div>
      </section>

      {activePage === 'materials' && (
        <section className="py-16 md:py-24 px-5 sm:px-8 bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {['All', 'Granite', 'Marble', 'Quartz', 'Quartzite', 'Porcelain', 'Custom Work'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMaterialFilter(cat)}
                    className={`rounded-full px-5 py-2 text-xs tracking-[0.14em] uppercase transition-colors ${
                      materialFilter === cat
                        ? 'bg-[#0B0B0B] text-[#E6C77A]'
                        : 'bg-[#F8F6F2] text-[#5C5954] hover:text-[#121212] border border-[#E9E6E1]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMaterials.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onSelectMaterial(item)}
                  className="group cursor-pointer rounded-2xl border border-[#E9E6E1] overflow-hidden bg-[#F8F6F2] hover:border-[#C9A24B] transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <StoneImage
                      src={item.image}
                      alt={item.alt}
                      objectPosition={item.objectPosition}
                      className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#8A6A1F] mb-1">
                      {item.origin}
                    </p>
                    <h2 className="font-serif-luxury text-2xl font-semibold text-[#121212] mb-2">
                      {item.name}
                    </h2>
                    <p className="text-sm text-[#5C5954] font-light leading-relaxed mb-4">
                      {item.shortDesc}
                    </p>
                    <p className="text-xs text-[#121212]/75">
                      {item.finishes.join(' · ')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {activePage === 'gallery' && (
        <section className="py-16 md:py-24 px-5 sm:px-8 bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {['All', 'Residence', 'Penthouse', 'Villa', 'Estate'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setGalleryFilter(tag)}
                  className={`rounded-full px-5 py-2 text-xs tracking-[0.14em] uppercase transition-colors ${
                    galleryFilter === tag
                      ? 'bg-[#0B0B0B] text-[#E6C77A]'
                      : 'bg-[#F8F6F2] text-[#5C5954] hover:text-[#121212] border border-[#E9E6E1]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((proj) => (
                <article
                  key={proj.id}
                  onClick={() => onSelectProject(proj)}
                  className="group cursor-pointer rounded-2xl overflow-hidden border border-[#E9E6E1] bg-[#F8F6F2]"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <StoneImage
                      src={proj.image}
                      alt={proj.alt}
                      className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#8A6A1F] mb-1.5">
                      {proj.metadataLine}
                    </p>
                    <h2 className="font-serif-luxury text-2xl font-semibold text-[#121212] mb-2">
                      {proj.title}
                    </h2>
                    <p className="text-sm text-[#5C5954] font-light leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {activePage === 'services' && (
        <>
          <ServicesSection onBookConsultation={() => onRequestQuote()} />
          <MetricsAndProcessSection />
        </>
      )}

      {activePage === 'about' && (
        <section className="py-16 md:py-24 px-5 sm:px-8 bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#8A6A1F]">
                Architectural Stone Atelier
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#121212]">
                Where Quarry Provenance Meets CNC Precision
              </h2>
              <p className="text-base text-[#5C5954] font-light leading-relaxed">
                Founded as a dedicated fabrication house for custom residential
                architecture, DL Countertops LLC unites curated European and
                South American stone slabs with digital laser templating and
                hand-finished edge artistry.
              </p>
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="rounded-full bg-[#0B0B0B] text-[#FFFFFF] px-8 py-3.5 text-xs tracking-[0.16em] uppercase hover:bg-gold-gradient hover:text-[#0B0B0B] transition-all"
              >
                Book a Private Slab Walk-Through
              </button>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                <StoneImage
                  src={IMG_SLAB_GALLERY}
                  alt="DL Countertops private slab gallery"
                  className="w-full h-full"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/5] mt-8">
                <StoneImage
                  src={IMG_CALACATTA_KITCHEN}
                  alt="Completed Calacatta Gold kitchen island"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <TestimonialsAndQuoteSection />
    </div>
  );
};
