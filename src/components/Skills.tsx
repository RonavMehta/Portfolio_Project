import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, CheckCircle, Terminal, Layers, TrendingUp, Palette } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('marketing');
  const [expandedSkillIndex, setExpandedSkillIndex] = useState<number | null>(0);

  const categoryIcons: Record<string, React.ReactNode> = {
    marketing: <TrendingUp className="w-4 h-4" />,
    strategy: <Sparkles className="w-4 h-4" />,
    design: <Palette className="w-4 h-4" />,
    technology: <Terminal className="w-4 h-4" />,
  };

  const currentCatData = SKILL_CATEGORIES.find((c) => c.id === activeCategory) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-[#292929]/50 pb-6">
        <div>
          <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-2">
            Section 03 // Competencies
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F4F4F0]">
            Core Skills & Methodologies
          </h2>
        </div>
        <p className="font-mono-custom text-xs text-[#666666] max-w-xs">
          Interactive categorical matrix. Click any skill item to inspect its practical application.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {SKILL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setExpandedSkillIndex(0);
              }}
              data-cursor="SELECT"
              className={`p-5 text-left border rounded-sm transition-all flex flex-col justify-between h-32 ${
                isActive
                  ? 'bg-[#141414] border-[#F4F4F0] text-[#F4F4F0] shadow-md'
                  : 'bg-[#0E0E0E] border-[#262626] text-[#AAAAAA] hover:border-[#444444] hover:text-[#F4F4F0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`p-2 rounded-sm ${isActive ? 'bg-[#222222] text-[#F4F4F0]' : 'bg-[#161616] text-[#666666]'}`}>
                  {categoryIcons[cat.id]}
                </span>
                <span className="font-mono-custom text-[11px] text-[#666666]">
                  {cat.items.length} Skills
                </span>
              </div>

              <div>
                <h3 className="font-mono-custom text-xs uppercase tracking-wider font-semibold">
                  {cat.title}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Category Display & Interactive Skill List */}
      <div className="bg-[#0E0E0E] border border-[#292929] rounded-sm p-6 sm:p-8">
        <div className="border-b border-[#242424] pb-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-1">
              Category Focus
            </span>
            <h3 className="text-2xl font-light text-[#F4F4F0]">
              {currentCatData.title}
            </h3>
          </div>
          <p className="text-sm text-[#AAAAAA] font-light max-w-md font-editorial italic">
            "{currentCatData.tagline}"
          </p>
        </div>

        {/* Skill Items Accordion / Expansion List */}
        <div className="space-y-3">
          {currentCatData.items.map((item, idx) => {
            const isExpanded = expandedSkillIndex === idx;
            return (
              <div
                key={item.name}
                className={`border rounded-sm transition-colors overflow-hidden ${
                  isExpanded
                    ? 'bg-[#141414] border-[#383838]'
                    : 'bg-[#101010] border-[#222222] hover:border-[#303030]'
                }`}
              >
                <button
                  onClick={() => setExpandedSkillIndex(isExpanded ? null : idx)}
                  data-cursor="EXPAND"
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left text-base text-[#F4F4F0] font-normal"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-custom text-xs text-[#666666]">
                      0{idx + 1}
                    </span>
                    <span className="font-medium">{item.name}</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono-custom text-[#AAAAAA]">
                    <span className="hidden sm:inline text-[11px] text-[#666666]">
                      {isExpanded ? 'Collapse' : 'Inspect Application'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#F4F4F0]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#666666]" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 border-t border-[#222222]/80 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-light">
                    <div className="p-4 bg-[#0A0A0A] border border-[#1E1E1E] rounded-sm">
                      <span className="font-mono-custom text-[10px] uppercase tracking-wider text-[#666666] block mb-1.5">
                        Competency Scope
                      </span>
                      <p className="text-[#AAAAAA] text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="p-4 bg-[#0A0A0A] border border-[#1E1E1E] rounded-sm">
                      <span className="font-mono-custom text-[10px] uppercase tracking-wider text-emerald-400/80 block mb-1.5">
                        Applied in Portfolio Work
                      </span>
                      <p className="text-[#F4F4F0] text-sm leading-relaxed">
                        {item.application}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
