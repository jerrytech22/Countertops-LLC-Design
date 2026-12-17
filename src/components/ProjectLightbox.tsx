import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectPhoto } from '../data/projectsCatalog';
import { StoneImage } from './StoneImage';

interface ProjectLightboxProps {
  project: ProjectPhoto | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onAskAboutProject: (project: ProjectPhoto) => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
  onAskAboutProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 bg-[#111B29]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFFFF] text-[#111B29] rounded-lg max-w-4xl w-full overflow-hidden border border-[#A7A6A7]/50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#F5F5F3] border-b border-[#A7A6A7]/40 flex items-center justify-center min-h-[260px] max-h-[68vh] p-3 sm:p-5">
          <StoneImage
            src={project.image}
            alt={project.alt}
            objectPosition={project.objectPosition}
            className="max-h-[62vh] w-full object-contain rounded-sm"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project viewer"
            className="absolute top-3 right-3 w-9 h-9 rounded-md bg-[#FFFFFF] border border-[#A7A6A7] flex items-center justify-center text-[#0E2C50] hover:border-[#105C97] hover:text-[#105C97]"
          >
            <X className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous project"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-[#FFFFFF]/95 border border-[#A7A6A7] flex items-center justify-center text-[#0E2C50] hover:border-[#105C97] hover:text-[#105C97]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next project"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-[#FFFFFF]/95 border border-[#A7A6A7] flex items-center justify-center text-[#0E2C50] hover:border-[#105C97] hover:text-[#105C97]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#105C97] mb-1">
              {project.category}
            </p>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#0E2C50] mb-1">
              {project.title}
            </h3>
            <p className="text-sm text-[#111B29]/80">{project.detail}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              onAskAboutProject(project);
              onClose();
            }}
            className="bg-[#0E2C50] hover:bg-[#105C97] text-[#FFFFFF] px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase rounded-md whitespace-nowrap shrink-0 transition-colors"
          >
            Ask About Similar Work
          </button>
        </div>
      </div>
    </div>
  );
};
