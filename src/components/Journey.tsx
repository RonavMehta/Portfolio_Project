import React from 'react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';
import { GraduationCap, Briefcase, Compass, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const Journey: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Education':
        return <GraduationCap className="w-4 h-4 text-[#F4F4F0]" />;
      case 'Projects':
        return <Briefcase className="w-4 h-4 text-[#F4F4F0]" />;
      case 'Exploration':
        return <Compass className="w-4 h-4 text-[#F4F4F0]" />;
      case 'Future':
        return <ArrowUpRight className="w-4 h-4 text-[#F4F4F0]" />;
      default:
        return <Compass className="w-4 h-4 text-[#F4F4F0]" />;
    }
  };

  return (
    <section id="journey" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 border-b border-[#292929]/50 pb-6">
        <div>
          <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-2">
            Section 04 // Progression
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F4F4F0]">
            Journey & Trajectory
          </h2>
        </div>
        <p className="font-mono-custom text-xs text-[#666666] max-w-xs">
          Verified milestones detailing academic foundation, research sprints, and forward trajectory.
        </p>
      </div>

      {/* Timeline Grid */}
      <div className="relative border-l border-[#292929] ml-3 sm:ml-6 space-y-12 sm:space-y-16 pl-6 sm:pl-10">
        {JOURNEY_MILESTONES.map((milestone, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Node Icon */}
            <div className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-6 h-6 rounded-full bg-[#080808] border border-[#444444] flex items-center justify-center group-hover:border-[#F4F4F0] group-hover:scale-110 transition-all">
              <span className="w-2 h-2 rounded-full bg-[#F4F4F0]" />
            </div>

            {/* Card Content */}
            <div className="bg-[#0E0E0E] border border-[#242424] hover:border-[#3E3E3E] transition-colors p-6 sm:p-8 rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-[#181818] border border-[#2E2E2E] rounded-sm">
                    {getCategoryIcon(milestone.category)}
                  </span>
                  <span className="font-mono-custom text-xs uppercase tracking-wider text-[#AAAAAA]">
                    {milestone.category}
                  </span>
                </div>
                
                <span className="font-mono-custom text-xs px-2.5 py-1 bg-[#141414] border border-[#2A2A2A] text-[#F4F4F0] rounded-sm">
                  {milestone.period}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-light text-[#F4F4F0] mb-1">
                {milestone.title}
              </h3>
              <p className="font-mono-custom text-xs text-[#888888] mb-4">
                {milestone.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#AAAAAA] font-light leading-relaxed mb-6">
                {milestone.description}
              </p>

              {/* Verified Highlights */}
              <div className="pt-4 border-t border-[#1C1C1C] space-y-2">
                <span className="font-mono-custom text-[11px] uppercase tracking-wider text-[#666666] block mb-2">
                  Key Milestones & Focus
                </span>
                {milestone.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs text-[#AAAAAA] font-light">
                    <span className="text-[#666666] font-mono-custom pt-0.5">•</span>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
