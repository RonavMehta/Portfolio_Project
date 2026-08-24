import React, { useState } from 'react';
import { ArrowUpRight, Filter, BookOpen } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCaseStudy, ProjectCategory } from '../types';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const categories = ['All', 'Consumer Behaviour', 'Digital Culture', 'Marketing', 'Technology', 'Brand Strategy'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 border-b border-[#292929]/50 pb-6">
        <div>
          <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-2">
            Section 02 // Body of Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F4F4F0]">
            Selected Projects & Concept Studies
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono-custom text-xs">
          <span className="text-[#666666] mr-2 flex items-center gap-1 text-[11px]">
            <Filter className="w-3 h-3" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              data-cursor="FILTER"
              className={`px-3 py-1.5 rounded-sm transition-all text-xs ${
                selectedCategory === cat
                  ? 'bg-[#F4F4F0] text-black font-medium'
                  : 'bg-[#121212] text-[#AAAAAA] hover:text-[#F4F4F0] hover:bg-[#1C1C1C] border border-[#262626]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Content Note on Labels */}
      <div className="mb-8 p-3.5 bg-[#0D0D0D] border border-[#222222] rounded-sm flex items-center justify-between text-xs font-mono-custom text-[#AAAAAA]">
        <div className="flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5 text-[#F4F4F0]" />
          <span>Transparent Labeling: Concept studies and independent analyses are clearly designated to maintain rigorous academic & strategic integrity.</span>
        </div>
        <span className="hidden md:inline text-[#666666]">
          Showing {filteredProjects.length} of {PROJECTS.length} Studies
        </span>
      </div>

      {/* Editorial Project Rows */}
      <div className="divide-y divide-[#292929]">
        {filteredProjects.map((project) => {
          const isHovered = hoveredProjectId === project.id;
          return (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              onMouseEnter={() => setHoveredProjectId(project.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
              data-cursor="VIEW"
              className="group relative py-8 sm:py-10 px-4 sm:px-6 transition-all duration-200 hover:bg-[#0E0E0E] cursor-pointer"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                {/* Index Number */}
                <div className="md:col-span-1">
                  <span className="font-mono-custom text-sm font-medium text-[#666666] group-hover:text-[#F4F4F0] transition-colors">
                    {project.number}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="md:col-span-5">
                  <h3 className="text-2xl sm:text-3xl font-light text-[#F4F4F0] group-hover:translate-x-1.5 transition-transform duration-200 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAAAAA] font-light line-clamp-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Category & Label Badge */}
                <div className="md:col-span-3 flex flex-wrap md:flex-col gap-2 items-start justify-center">
                  <span className="font-mono-custom text-xs text-[#F4F4F0]">
                    {project.category}
                  </span>
                  <span className="font-mono-custom text-[11px] px-2 py-0.5 bg-[#161616] border border-[#2E2E2E] text-[#AAAAAA] rounded-sm">
                    {project.label}
                  </span>
                </div>

                {/* Year */}
                <div className="md:col-span-1">
                  <span className="font-mono-custom text-xs text-[#666666]">
                    {project.year}
                  </span>
                </div>

                {/* Action Arrow */}
                <div className="md:col-span-2 flex items-center justify-end">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-[#292929] group-hover:border-[#F4F4F0] group-hover:bg-[#F4F4F0] group-hover:text-black text-[#AAAAAA] font-mono-custom text-xs transition-all duration-200">
                    <span className="hidden sm:inline font-medium">Read Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Dynamic Abstract Preview on Row Expansion / Hover preview bar */}
              <div className="mt-4 pt-3 border-t border-[#1C1C1C] flex flex-wrap items-center justify-between text-xs text-[#666666] font-mono-custom">
                <span className="line-clamp-1 max-w-2xl text-[#888888] font-light">
                  <span className="text-[#555555]">THE QUESTION:</span> {project.theQuestion}
                </span>
                <span className="text-[#888888] hidden lg:inline">
                  Click for 6-Part Deep Dive
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
