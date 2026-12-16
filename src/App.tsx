/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSlideshow } from './components/HeroSlideshow';
import { BrandStatementSection } from './components/BrandStatementSection';
import { MaterialsGridSection } from './components/MaterialsGridSection';
import { StoneCollectionSection } from './components/StoneCollectionSection';
import { ServicesSection } from './components/ServicesSection';
import { StudyInContrastCarousel } from './components/StudyInContrastCarousel';
import { CurvedGallerySection } from './components/CurvedGallerySection';
import { MetricsAndProcessSection } from './components/MetricsAndProcessSection';
import { TestimonialsAndQuoteSection } from './components/TestimonialsAndQuoteSection';
import { Footer } from './components/Footer';
import {
  DesignSystemModal,
  MaterialModal,
  ProjectLightbox,
} from './components/StudioModals';
import { InnerPageViews } from './components/InnerPageViews';
import {
  FeaturedProject,
  MATERIALS_SHOWCASE,
  MaterialItem,
  PageView,
} from './data/stoneCatalog';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedMaterial, setSelectedMaterial] =
    useState<MaterialItem | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProject | null>(null);
  const [designSystemOpen, setDesignSystemOpen] = useState(false);
  const [preselectedQuoteMaterial, setPreselectedQuoteMaterial] =
    useState<string>('');

  const scrollToSection = (sectionId: string) => {
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleHeaderNavigate = (page: PageView, sectionId?: string) => {
    if (page === 'home') {
      setActivePage('home');
      if (sectionId) scrollToSection(sectionId);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (activePage === 'home' && sectionId) {
      scrollToSection(sectionId);
    } else {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenInnerPage = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (materialChoice?: string) => {
    if (materialChoice) {
      setPreselectedQuoteMaterial(materialChoice);
    }
    scrollToSection('quote-section');
  };

  const handleCollectionSelect = (panelName: string) => {
    const matched = MATERIALS_SHOWCASE.find(
      (m) => m.name.toLowerCase() === panelName.toLowerCase()
    );
    if (matched) {
      setSelectedMaterial(matched);
    } else {
      handleOpenQuote(panelName);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F2] text-[#121212]">
      <Preloader />

      <Navbar
        activePage={activePage}
        onNavigate={handleHeaderNavigate}
        onOpenQuote={() => handleOpenQuote()}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            {/* 1. Full-Bleed Cinematic Hero Slideshow */}
            <HeroSlideshow
              onRequestQuote={() => handleOpenQuote()}
              onViewWork={() => scrollToSection('projects-section')}
            />

            {/* 2. Split Brand Statement */}
            <BrandStatementSection onEnquire={() => handleOpenQuote()} />

            {/* 3. Staggered "Luxury Begins With Material" Grid */}
            <MaterialsGridSection
              onSelectMaterial={(m) => setSelectedMaterial(m)}
            />

            {/* 4. Dark "Our Stone Collection" Vertical Expanding Panels */}
            <StoneCollectionSection
              onExploreMaterial={handleCollectionSelect}
            />

            {/* 5. Design • Fabricate • Install Services */}
            <ServicesSection onBookConsultation={() => handleOpenQuote()} />

            {/* 6. Featured Projects "A Study in Contrast" Carousel */}
            <StudyInContrastCarousel
              onSelectProject={(p) => setSelectedProject(p)}
            />

            {/* 7. Curved Panoramic Gallery Strip */}
            <CurvedGallerySection
              onStartProject={() => handleOpenQuote()}
              onOpenGalleryPage={() => handleOpenInnerPage('gallery')}
            />

            {/* 8. Why Choose Us Metrics & 9. Horizontal 5-Step Process */}
            <MetricsAndProcessSection />

            {/* 10. Minimal Serif Testimonials & 11. Quote Consultation CTA Band */}
            <TestimonialsAndQuoteSection
              preselectedMaterial={preselectedQuoteMaterial}
            />
          </>
        ) : (
          <InnerPageViews
            activePage={activePage}
            onBackHome={() => {
              setActivePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectMaterial={(m) => setSelectedMaterial(m)}
            onSelectProject={(p) => setSelectedProject(p)}
            onRequestQuote={handleOpenQuote}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => handleOpenInnerPage(page)}
        onOpenDesignSystem={() => setDesignSystemOpen(true)}
        onOpenQuote={() => handleOpenQuote()}
      />

      {/* Interactive Modals */}
      <MaterialModal
        material={selectedMaterial}
        onClose={() => setSelectedMaterial(null)}
        onRequestQuote={(name) => handleOpenQuote(name)}
      />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(spec) => handleOpenQuote(spec)}
      />

      <DesignSystemModal
        open={designSystemOpen}
        onClose={() => setDesignSystemOpen(false)}
      />
    </div>
  );
}
