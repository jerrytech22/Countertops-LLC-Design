import React, { useCallback, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioFilter, PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectLightbox } from './components/ProjectLightbox';
import {
  COMPLETED_PROJECTS,
  ProjectCategory,
  ProjectPhoto,
} from './data/projectsCatalog';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectPhoto | null>(null);
  const [inquiryTopic, setInquiryTopic] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleViewCategoryProjects = useCallback(
    (category: ProjectCategory) => {
      setActiveFilter(category);
      scrollToSection('projects-section');
    },
    [scrollToSection]
  );

  const handleRequestEstimateForSpace = useCallback(
    (topic: string) => {
      setInquiryTopic(topic);
      scrollToSection('contact-section');
    },
    [scrollToSection]
  );

  const visibleProjectList = useMemo(() => {
    if (activeFilter === 'All') {
      const overview = COMPLETED_PROJECTS.filter((p) => p.featuredInOverview);
      const remaining = COMPLETED_PROJECTS.filter((p) => !p.featuredInOverview);
      return [...overview, ...remaining];
    }
    return COMPLETED_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const handleStepLightbox = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject || visibleProjectList.length === 0) return;
      const idx = visibleProjectList.findIndex((p) => p.id === selectedProject.id);
      if (idx === -1) return;
      const nextIdx =
        (idx + direction + visibleProjectList.length) % visibleProjectList.length;
      setSelectedProject(visibleProjectList[nextIdx]);
    },
    [selectedProject, visibleProjectList]
  );

  const handleAskAboutProject = useCallback(
    (project: ProjectPhoto) => {
      const mappedTopic =
        project.category === 'Bathrooms'
          ? 'Showers'
          : project.category === 'Vanities'
            ? 'Bathroom Vanities'
            : project.category === 'Kitchens'
              ? 'Kitchens & Kitchen Countertops'
              : project.category === 'Barbecues'
                ? 'Outdoor BBQ Areas'
                : project.category;
      setInquiryTopic(mappedTopic);
      scrollToSection('contact-section');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#111B29]">
      <Navbar onNavigateSection={scrollToSection} />

      <main className="flex-1">
        <HeroSection onScrollToSection={scrollToSection} />

        <ServicesSection
          onViewCategoryProjects={handleViewCategoryProjects}
          onRequestEstimateForSpace={handleRequestEstimateForSpace}
        />

        <PortfolioSection
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          onSelectProject={setSelectedProject}
        />

        <AboutSection />

        <FaqSection />

        <ContactSection preselectedTopic={inquiryTopic} />
      </main>

      <Footer onNavigateSection={scrollToSection} />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleStepLightbox(-1)}
        onNext={() => handleStepLightbox(1)}
        onAskAboutProject={handleAskAboutProject}
      />
    </div>
  );
}
