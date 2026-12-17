import React, { useMemo } from 'react';
import { Expand } from 'lucide-react';
import {
  COMPLETED_PROJECTS,
  PORTFOLIO_CATEGORIES,
  ProjectCategory,
  ProjectPhoto,
} from '../data/projectsCatalog';
import { StoneImage } from './StoneImage';

export type PortfolioFilter = 'All' | ProjectCategory;

interface PortfolioSectionProps {
  activeFilter: PortfolioFilter;
  onChangeFilter: (filter: PortfolioFilter) => void;
  onSelectProject: (project: ProjectPhoto) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeFilter,
  onChangeFilter,
  onSelectProject,
}) => {
  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Kitchens: 0,
      Bathrooms: 0,
      Vanities: 0,
      'Home Bars': 0,
      Fireplaces: 0,
      Barbecues: 0,
    };
    for (const item of COMPLETED_PROJECTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const visibleCategories = useMemo(
    () => PORTFOLIO_CATEGORIES.filter((cat) => categoryCounts[cat.id] > 0),
    [categoryCounts],
  );

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') {
      const overview = COMPLETED_PROJECTS.filter((p) => p.featuredInOverview);
      const remaining = COMPLETED_PROJECTS.filter((p) => !p.featuredInOverview);
      return [...overview, ...remaining];
    }
    return COMPLETED_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const activeCategoryMeta = useMemo(() => {
    if (activeFilter === 'All') return null;
    return visibleCategories.find((c) => c.id === activeFilter) ?? null;
  }, [activeFilter, visibleCategories]);

  return (
    <section
      id="projects-section"
      className="bg-[#FFFFFF] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#A7A6A7]/40"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#105C97] mb-2">
              Our Recent Work
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#0E2C50]">
              See the Difference in Our Work
            </h2>
          </div>
          <p className="text-sm text-[#111B29]/80 max-w-md leading-relaxed">
            Explore our countertop projects and discover the craftsmanship,
            attention to detail, and finishing that DL Countertops LLC brings to
            every space.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-2 border-b border-[#A7A6A7]/40 pb-4 mb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'All'}
            onClick={() => onChangeFilter('All')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium tracking-[0.06em] uppercase rounded-md border transition-colors duration-200 ${
              activeFilter === 'All'
                ? 'bg-[#0E2C50] text-[#FFFFFF] border-[#0E2C50]'
                : 'bg-[#F5F5F3] text-[#111B29] border-[#A7A6A7]/50 hover:border-[#105C97] hover:text-[#105C97]'
            }`}
          >
            All Work ({COMPLETED_PROJECTS.length})
          </button>

          {visibleCategories.map((category) => {
            const isActive = activeFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeFilter(category.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium tracking-[0.06em] uppercase rounded-md border transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#0E2C50] text-[#FFFFFF] border-[#0E2C50]'
                    : 'bg-[#F5F5F3] text-[#111B29] border-[#A7A6A7]/50 hover:border-[#105C97] hover:text-[#105C97]'
                }`}
              >
                {category.label} ({categoryCounts[category.id]})
              </button>
            );
          })}
        </div>

        {/* Category Context Summary */}
        {activeCategoryMeta && (
          <div className="mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F5F5F3] border border-[#D3C7B6] rounded-md px-4 py-3 text-sm text-[#111B29]">
            <span>
              <strong className="font-semibold text-[#0E2C50]">
                {activeCategoryMeta.label}:
              </strong>{' '}
              {activeCategoryMeta.summary}
            </span>
            <span className="text-xs text-[#105C97] font-medium tabular-nums whitespace-nowrap">
              {visibleProjects.length}{' '}
              {visibleProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
        )}

        {/* Completed Work Grid — Full-Size High-Resolution Photos Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-[#F5F5F3] border border-[#A7A6A7]/45 rounded-lg overflow-hidden flex flex-col hover:border-[#105C97] transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#105C97]"
                aria-label={`Inspect ${project.title}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F3]">
                  <StoneImage
                    src={project.image}
                    alt={project.alt}
                    objectPosition={project.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-8 h-8 rounded-md bg-[#FFFFFF]/95 border border-[#A7A6A7]/50 text-[#0E2C50] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="p-4 bg-[#FFFFFF] border-t border-[#A7A6A7]/35 flex-1 flex flex-col justify-between gap-1.5">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#0E2C50] group-hover:text-[#105C97] transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-[#111B29]/75 tracking-[0.02em]">
                  {project.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
