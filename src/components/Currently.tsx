import React, { useState } from 'react';
import { CURRENTLY_ITEMS } from '../data/portfolioData';
import { Radio, BookOpen, Code, Compass, GraduationCap, ChevronRight } from 'lucide-react';

export const Currently: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(3); // Default expanded to reading notes

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Learning':
        return <GraduationCap className="w-4 h-4 text-sky-400" />;
      case 'Building':
        return <Code className="w-4 h-4 text-emerald-400" />;
      case 'Exploring':
        return <Compass className="w-4 h-4 text-purple-400" />;
      case 'Reading':
        return <BookOpen className="w-4 h-4 text-amber-400" />;
      default:
        return <Radio className="w-4 h-4 text-[#AAAAAA]" />;
    }
  };

  return (
    <section id="currently" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 border-b border-[#292929]/50 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA]">
              Section 06 // Live Status Board
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F4F4F0]">
            Currently & In Progress
          </h2>
        </div>
        <p className="font-mono-custom text-xs text-[#666666] max-w-xs">
          Real-time snapshot of active studies, builds, reading lists, and explorations.
        </p>
      </div>

      {/* Grid of 4 Activities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CURRENTLY_ITEMS.map((item, idx) => {
          const isExpanded = activeItemIndex === idx;
          return (
            <div
              key={item.topic}
              onClick={() => setActiveItemIndex(isExpanded ? null : idx)}
              data-cursor="INSPECT"
              className={`p-6 sm:p-7 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isExpanded
                  ? 'bg-[#121212] border-[#444444] shadow-lg'
                  : 'bg-[#0E0E0E] border-[#242424] hover:border-[#383838]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-[#181818] border border-[#2A2A2A] rounded-sm">
                      {getTypeIcon(item.type)}
                    </span>
                    <span className="font-mono-custom text-xs uppercase tracking-wider text-[#F4F4F0] font-medium">
                      {item.type}
                    </span>
                  </div>

                  {item.meta && (
                    <span className="font-mono-custom text-[11px] px-2 py-0.5 bg-[#161616] border border-[#2E2E2E] text-[#888888] rounded-sm">
                      {item.meta}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-light text-[#F4F4F0] mb-2">
                  {item.topic}
                </h3>
                <p className="text-sm text-[#AAAAAA] font-light leading-relaxed mb-4">
                  {item.detail}
                </p>

                {isExpanded && item.notes && (
                  <div className="mt-4 p-4 bg-[#0A0A0A] border border-[#222222] rounded-sm animate-in fade-in duration-200">
                    <span className="font-mono-custom text-[10px] uppercase tracking-wider text-[#666666] block mb-1">
                      Working Notes & Reflection
                    </span>
                    <p className="text-xs text-[#F4F4F0] font-light leading-relaxed">
                      {item.notes}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-[#1C1C1C] flex items-center justify-between text-xs font-mono-custom text-[#666666]">
                <span className="text-[11px]">
                  {isExpanded ? 'Tap to collapse' : 'Click for notes'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90 text-[#F4F4F0]' : 'text-[#666666]'}`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
