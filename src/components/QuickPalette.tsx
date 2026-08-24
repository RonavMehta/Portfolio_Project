import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, FileText, Sparkles, Compass, Mail, ChevronRight } from 'lucide-react';
import { PROJECTS, SKILL_CATEGORIES, INTEREST_TILES } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types';

interface QuickPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (p: ProjectCaseStudy) => void;
}

export const QuickPalette: React.FC<QuickPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          setQuery('');
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = PROJECTS.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.summary.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  const sections = [
    { name: 'Selected Work', hash: '#work', desc: 'Case studies & concept research' },
    { name: 'About & Perspective', hash: '#about', desc: 'Intellectual drive & core stance' },
    { name: 'Skills & Competencies', hash: '#skills', desc: 'Marketing, Strategy, Tech, Design' },
    { name: 'Journey & Milestones', hash: '#journey', desc: 'Verified academic & project timeline' },
    { name: 'Beyond the Resume', hash: '#beyond', desc: 'Music, Design, Fitness, Culture' },
    { name: 'Currently Active', hash: '#currently', desc: 'Active learning, building, reading' },
    { name: 'Contact & Let\'s Talk', hash: '#contact', desc: 'Email, LinkedIn, message demo' },
  ].filter(s => s.name.toLowerCase().includes(query.toLowerCase()) || s.desc.toLowerCase().includes(query.toLowerCase()));

  const handleJumpToSection = (hash: string) => {
    onClose();
    const id = hash.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-[#0E0E0E] border border-[#333333] rounded-sm shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#242424] bg-[#121212]">
          <Search className="w-4 h-4 text-[#AAAAAA] mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search projects, skills, philosophies, topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#F4F4F0] placeholder:text-[#666666] outline-none font-mono-custom"
          />
          <button
            onClick={onClose}
            className="p-1 text-[#AAAAAA] hover:text-[#F4F4F0] rounded-sm ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <span className="font-mono-custom text-[11px] uppercase tracking-wider text-[#666666] block mb-2.5 px-2">
                Case Studies & Concepts ({filteredProjects.length})
              </span>
              <div className="space-y-1.5">
                {filteredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      onClose();
                      onSelectProject(proj);
                    }}
                    className="w-full p-2.5 bg-[#141414] hover:bg-[#1C1C1C] border border-[#222222] hover:border-[#3E3E3E] rounded-sm text-left flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-[#888888] group-hover:text-[#F4F4F0]" />
                      <div>
                        <div className="text-sm font-medium text-[#F4F4F0]">
                          {proj.title}
                        </div>
                        <div className="text-xs text-[#AAAAAA] font-light">
                          {proj.category} • {proj.label}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-custom text-xs text-[#666666] group-hover:text-[#F4F4F0] flex items-center gap-1">
                      Read Study <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section Navigation Results */}
          {sections.length > 0 && (
            <div>
              <span className="font-mono-custom text-[11px] uppercase tracking-wider text-[#666666] block mb-2.5 px-2">
                Portfolio Sections
              </span>
              <div className="space-y-1.5">
                {sections.map((sec) => (
                  <button
                    key={sec.hash}
                    onClick={() => handleJumpToSection(sec.hash)}
                    className="w-full p-2.5 bg-[#141414] hover:bg-[#1C1C1C] border border-[#222222] hover:border-[#3E3E3E] rounded-sm text-left flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Compass className="w-4 h-4 text-[#888888] group-hover:text-[#F4F4F0]" />
                      <div>
                        <div className="text-sm font-medium text-[#F4F4F0]">
                          {sec.name}
                        </div>
                        <div className="text-xs text-[#AAAAAA] font-light">
                          {sec.desc}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-custom text-xs text-[#666666] group-hover:text-[#F4F4F0] flex items-center gap-1">
                      Jump <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length === 0 && sections.length === 0 && (
            <div className="py-10 text-center text-sm font-mono-custom text-[#666666]">
              No exact match found for "{query}". Try "Nike", "AI", "Strategy", "Music", or "Skills".
            </div>
          )}
        </div>

        {/* Modal Footer Tip */}
        <div className="px-4 py-2.5 bg-[#0A0A0A] border-t border-[#222222] flex items-center justify-between text-[11px] font-mono-custom text-[#666666]">
          <span>Type to filter portfolio index</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
