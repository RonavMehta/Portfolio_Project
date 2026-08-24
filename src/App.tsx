/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SelectedWork } from './components/SelectedWork';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { BeyondResume } from './components/BeyondResume';
import { Currently } from './components/Currently';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { QuickPalette } from './components/QuickPalette';
import { PROJECTS } from './data/portfolioData';
import { ProjectCaseStudy } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Handle URL hash on initial load (e.g. #work-nike-gen-z)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#work-')) {
      const projId = hash.replace('#work-', '');
      const match = PROJECTS.find((p) => p.id === projId);
      if (match) {
        setSelectedProject(match);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F4F4F0] selection:bg-neutral-200 selection:text-black relative">
      {/* Custom Desktop Cursor */}
      <CustomCursor />

      {/* Top Navigation */}
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      {/* Main Content Flow according to PRD IA:
          HOME -> HERO -> ABOUT -> SELECTED WORK -> SKILLS -> JOURNEY -> BEYOND THE RESUME -> CURRENTLY -> CONTACT
      */}
      <main className="relative z-10">
        <Hero />
        <About />
        <SelectedWork onSelectProject={(project) => setSelectedProject(project)} />
        <Skills />
        <Journey />
        <BeyondResume />
        <Currently />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Case Study Deep-Dive Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          allProjects={PROJECTS}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(p) => setSelectedProject(p)}
        />
      )}

      {/* Quick Search Palette (Cmd+K) */}
      <QuickPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}
