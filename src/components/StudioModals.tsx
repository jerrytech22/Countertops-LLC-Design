import React from 'react';
import { X } from 'lucide-react';
import {
  DESIGN_SYSTEM_DELIVERABLES,
  FeaturedProject,
  MaterialItem,
} from '../data/stoneCatalog';
import { StoneImage } from './StoneImage';

interface MaterialModalProps {
  material: MaterialItem | null;
  onClose: () => void;
  onRequestQuote: (materialName: string) => void;
}

export const MaterialModal: React.FC<MaterialModalProps> = ({
  material,
  onClose,
  onRequestQuote,
}) => {
  if (!material) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${material.name} Specifications`}
      className="fixed inset-0 z-50 bg-[#0B0B0B]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#F8F6F2] text-[#121212] rounded-2xl max-w-3xl w-full overflow-hidden border border-[#C9A24B]/35 shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#121212]">
          <StoneImage
            src={material.image}
            alt={material.alt}
            objectPosition={material.objectPosition}
            className="w-full h-full"
          />
        </div>
        <div className="md:col-span-7 p-7 sm:p-9 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close material details"
            className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[#E9E6E1] flex items-center justify-center text-[#121212] hover:border-[#C9A24B]"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="text-[11px] tracking-[0.2em] uppercase text-[#8A6A1F] font-medium mb-2">
            {material.origin}
          </p>
          <h3 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#121212] mb-4">
            {material.name}
          </h3>
          <p className="text-sm text-[#5C5954] font-light leading-relaxed mb-6">
            {material.fullDesc}
          </p>

          <div className="space-y-3 border-t border-[#E9E6E1] pt-5 mb-7 text-xs">
            <div>
              <span className="uppercase tracking-[0.14em] text-[#8A6A1F] block mb-0.5">
                Available Finishes
              </span>
              <span className="text-[#121212]">
                {material.finishes.join(' · ')}
              </span>
            </div>
            <div>
              <span className="uppercase tracking-[0.14em] text-[#8A6A1F] block mb-0.5">
                Slab Thicknesses
              </span>
              <span className="text-[#121212]">{material.thickness}</span>
            </div>
            <div>
              <span className="uppercase tracking-[0.14em] text-[#8A6A1F] block mb-0.5">
                Ideal Applications
              </span>
              <span className="text-[#121212]">
                {material.applications.join(' · ')}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onRequestQuote(material.name);
              onClose();
            }}
            className="rounded-full bg-gold-gradient text-[#0B0B0B] px-7 py-3 text-xs tracking-[0.16em] uppercase font-medium hover:shadow-lg transition-all"
          >
            Request {material.name} Slab Quote
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProjectLightboxProps {
  project: FeaturedProject | null;
  onClose: () => void;
  onRequestQuote: (stoneSpec: string) => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  onClose,
  onRequestQuote,
}) => {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 bg-[#0B0B0B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="bg-[#121212] text-[#F8F6F2] rounded-2xl max-w-4xl w-full overflow-hidden border border-[#C9A24B]/35 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-[#0B0B0B]">
          <StoneImage
            src={project.image}
            alt={project.alt}
            objectPosition={project.objectPosition}
            className="w-full h-full"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0B0B0B]/75 border border-[#C9A24B]/40 flex items-center justify-center text-[#FFFFFF] hover:border-[#C9A24B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-7 sm:p-9 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#C9A24B] mb-2">
              {project.metadataLine}
            </p>
            <h3 className="font-serif-luxury text-3xl text-[#FFFFFF] mb-2">
              {project.title}
            </h3>
            <p className="text-sm text-[#F8F6F2]/75 font-light leading-relaxed mb-3">
              {project.summary}
            </p>
            <p className="text-xs text-[#E6C77A] tracking-wide">
              Edge Profile: {project.edgeProfile}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onRequestQuote(project.stoneSpec);
              onClose();
            }}
            className="rounded-full bg-gold-gradient text-[#0B0B0B] px-7 py-3 text-xs tracking-[0.16em] uppercase font-medium whitespace-nowrap shrink-0"
          >
            Enquire About Similar Stone
          </button>
        </div>
      </div>
    </div>
  );
};

interface DesignSystemModalProps {
  open: boolean;
  onClose: () => void;
}

export const DesignSystemModal: React.FC<DesignSystemModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Design System and Architectural Blueprint"
      className="fixed inset-0 z-50 bg-[#0B0B0B]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#F8F6F2] text-[#121212] rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto border border-[#C9A24B]/40 p-6 sm:p-10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close design system specification"
          className="sticky top-0 float-right w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E9E6E1] flex items-center justify-center text-[#121212] hover:border-[#C9A24B]"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-2">
          Studio Architecture &amp; Deliverables
        </p>
        <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#121212] mb-6">
          DL Countertops LLC — Design System &amp; Page Blueprint
        </h2>

        {/* Color Tokens */}
        <div className="mb-8">
          <h3 className="text-xs tracking-[0.18em] uppercase text-[#121212] font-medium mb-4">
            01. Palette &amp; Surface Tokens
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {DESIGN_SYSTEM_DELIVERABLES.colors.map((c) => (
              <div
                key={c.name}
                className="bg-[#FFFFFF] rounded-xl border border-[#E9E6E1] p-4"
              >
                <div
                  className="h-8 rounded-lg mb-3 border border-[#E9E6E1]"
                  style={{
                    background: c.hex.includes('→')
                      ? 'linear-gradient(135deg, #E6C77A, #B8892F, #8A6A1F)'
                      : c.hex,
                  }}
                />
                <p className="text-sm font-medium text-[#121212]">{c.name}</p>
                <p className="text-xs text-[#8A6A1F] tabular-nums mb-1">
                  {c.hex}
                </p>
                <p className="text-xs text-[#5C5954] font-light">{c.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="mb-8">
          <h3 className="text-xs tracking-[0.18em] uppercase text-[#121212] font-medium mb-4">
            02. Typographic Hierarchy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DESIGN_SYSTEM_DELIVERABLES.typography.map((t) => (
              <div
                key={t.role}
                className="bg-[#FFFFFF] rounded-xl border border-[#E9E6E1] p-4"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#8A6A1F] mb-1">
                  {t.role}
                </p>
                <p className="font-serif-luxury text-xl font-semibold text-[#121212] mb-1">
                  {t.family}
                </p>
                <p className="text-xs text-[#5C5954] font-light">{t.usage}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Image Sizes */}
        <div className="mb-8">
          <h3 className="text-xs tracking-[0.18em] uppercase text-[#121212] font-medium mb-4">
            03. Recommended Production Photography Matrix
          </h3>
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E9E6E1] divide-y divide-[#E9E6E1]">
            {DESIGN_SYSTEM_DELIVERABLES.recommendedImages.map((img) => (
              <div
                key={img.section}
                className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs"
              >
                <span className="sm:col-span-4 font-medium text-[#121212]">
                  {img.section}
                </span>
                <span className="sm:col-span-3 text-[#8A6A1F] tabular-nums">
                  {img.dimensions}
                </span>
                <span className="sm:col-span-5 text-[#5C5954] font-light">
                  {img.subject}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inner Pages Architecture */}
        <div>
          <h3 className="text-xs tracking-[0.18em] uppercase text-[#121212] font-medium mb-4">
            04. Inner Page Architecture (Live in Navigation)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {DESIGN_SYSTEM_DELIVERABLES.innerPages.map((p) => (
              <div
                key={p.page}
                className="bg-[#FFFFFF] rounded-xl border border-[#E9E6E1] p-4"
              >
                <p className="font-serif-luxury text-lg font-semibold text-[#121212] mb-1">
                  {p.page}
                </p>
                <p className="text-xs text-[#5C5954] font-light">{p.purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
