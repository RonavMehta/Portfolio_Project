import React, { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, Compass, Share2, Copy, Check } from 'lucide-react';
import { ProjectCaseStudy } from '../types';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (p: ProjectCaseStudy) => void;
  allProjects: ProjectCaseStudy[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!project) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const currentIndex = allProjects.findIndex((p) => p.id === project.id);
        const nextIndex = (currentIndex + 1) % allProjects.length;
        onSelectProject(allProjects[nextIndex]);
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = allProjects.findIndex((p) => p.id === project.id);
        const prevIndex = (currentIndex - 1 + allProjects.length) % allProjects.length;
        onSelectProject(allProjects[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    if (project) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose, onSelectProject, allProjects]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}#work-${project.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[100vh] sm:max-h-[92vh] bg-[#0A0A0A] border-0 sm:border border-[#292929] rounded-none sm:rounded-sm flex flex-col shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#292929] bg-[#0E0E0E] shrink-0">
          <div className="flex items-center gap-3 font-mono-custom text-xs">
            <span className="text-[#666666]">CASE STUDY</span>
            <span className="text-[#666666]">/</span>
            <span className="text-[#F4F4F0] font-medium">{project.number}</span>
            <span className="hidden sm:inline-block px-2 py-0.5 bg-[#1A1A1A] border border-[#333333] text-[#AAAAAA] rounded-sm text-[11px]">
              {project.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              data-cursor="COPY"
              className="p-2 text-[#AAAAAA] hover:text-[#F4F4F0] border border-[#292929] hover:border-[#444444] rounded-sm bg-[#121212] transition-colors text-xs font-mono-custom flex items-center gap-1.5"
              title="Copy link to case study"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              data-cursor="CLOSE"
              className="p-2 text-[#AAAAAA] hover:text-[#F4F4F0] border border-[#292929] hover:border-[#444444] rounded-sm bg-[#121212] transition-colors"
              aria-label="Close modal (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-10 focus:outline-none">
          {/* Header Metadata */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4 font-mono-custom text-xs">
              <span className="px-2.5 py-1 bg-[#181818] border border-[#292929] text-[#F4F4F0] rounded-sm">
                {project.category}
              </span>
              <span className="px-2.5 py-1 bg-[#141414] border border-[#262626] text-[#AAAAAA] rounded-sm">
                Year: {project.year}
              </span>
              <span className="px-2.5 py-1 bg-amber-950/20 border border-amber-900/40 text-amber-300 rounded-sm text-[11px]">
                {project.label}
              </span>
            </div>

            <h1
              id="case-study-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#F4F4F0] tracking-tight mb-3"
            >
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-[#AAAAAA] font-light leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          {/* Executive Summary Callout */}
          <div className="p-5 sm:p-6 bg-[#121212] border-l-2 border-[#F4F4F0] border-y border-r border-[#242424] rounded-r-sm">
            <span className="font-mono-custom text-[11px] uppercase tracking-widest text-[#AAAAAA] block mb-2">
              Executive Abstract
            </span>
            <p className="text-[#F4F4F0] text-base leading-relaxed font-light">
              {project.summary}
            </p>
          </div>

          {/* 01. The Central Question */}
          <section className="border-t border-[#292929]/70 pt-8">
            <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] mb-3 flex items-center gap-2">
              <span className="text-[#F4F4F0]">01</span>
              <span>/</span>
              <span>The Question</span>
            </div>
            <div className="p-6 bg-[#0E0E0E] border border-[#292929] rounded-sm">
              <h3 className="text-xl sm:text-2xl font-light text-[#F4F4F0] leading-snug font-editorial italic">
                "{project.theQuestion}"
              </h3>
            </div>
          </section>

          {/* 02. Context & Background */}
          <section className="border-t border-[#292929]/70 pt-8">
            <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] mb-3 flex items-center gap-2">
              <span className="text-[#F4F4F0]">02</span>
              <span>/</span>
              <span>Context & Background</span>
            </div>
            <p className="text-base text-[#AAAAAA] leading-relaxed font-light">
              {project.context}
            </p>
          </section>

          {/* 03. Approach & Methodology */}
          <section className="border-t border-[#292929]/70 pt-8">
            <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] mb-4 flex items-center gap-2">
              <span className="text-[#F4F4F0]">03</span>
              <span>/</span>
              <span>Research & Analytical Approach</span>
            </div>
            <div className="space-y-3">
              {project.approach.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 bg-[#0E0E0E] border border-[#222222] rounded-sm"
                >
                  <span className="font-mono-custom text-xs font-semibold text-[#666666] pt-0.5">
                    STEP {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[#AAAAAA] font-light leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 04. Key Findings with Evidence vs Conceptual Badges */}
          <section className="border-t border-[#292929]/70 pt-8">
            <div className="flex items-center justify-between mb-4">
              <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] flex items-center gap-2">
                <span className="text-[#F4F4F0]">04</span>
                <span>/</span>
                <span>Key Findings & Observations</span>
              </div>
              <span className="font-mono-custom text-[11px] text-[#666666] hidden sm:inline">
                Classified by Evidence Type
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {project.findings.map((finding, idx) => {
                const isEvidence = finding.type === 'evidence';
                return (
                  <div
                    key={idx}
                    className={`p-5 rounded-sm border ${
                      isEvidence
                        ? 'bg-[#0E0E0E] border-[#292929]'
                        : 'bg-[#111111] border-[#333333]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h4 className="text-base font-medium text-[#F4F4F0]">
                        {finding.title}
                      </h4>
                      <span
                        className={`text-[10px] font-mono-custom uppercase tracking-wider px-2 py-0.5 rounded-sm shrink-0 ${
                          isEvidence
                            ? 'bg-blue-950/40 text-blue-300 border border-blue-800/40'
                            : 'bg-purple-950/40 text-purple-300 border border-purple-800/40'
                        }`}
                      >
                        {isEvidence ? 'Evidence-Based Finding' : 'Conceptual Model'}
                      </span>
                    </div>
                    <p className="text-sm text-[#AAAAAA] leading-relaxed font-light">
                      {finding.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 05. Visual Framework (if present) */}
          {project.frameworkTitle && project.frameworkPoints && (
            <section className="border-t border-[#292929]/70 pt-8">
              <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] mb-4 flex items-center gap-2">
                <span className="text-[#F4F4F0]">05</span>
                <span>/</span>
                <span>Framework: {project.frameworkTitle}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.frameworkPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#141414] border border-[#292929] rounded-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono-custom text-[11px] text-[#666666] block mb-2">
                        PILLAR 0{idx + 1}
                      </span>
                      <h5 className="text-sm font-medium text-[#F4F4F0] mb-2">
                        {point.title}
                      </h5>
                      <p className="text-xs text-[#AAAAAA] font-light leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 06. Strategic Takeaway */}
          <section className="border-t border-[#292929]/70 pt-8">
            <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] mb-3 flex items-center gap-2">
              <span className="text-[#F4F4F0]">06</span>
              <span>/</span>
              <span>Strategic Takeaway</span>
            </div>
            <div className="p-6 bg-[#161616] border border-[#333333] rounded-sm">
              <p className="text-base sm:text-lg text-[#F4F4F0] font-light leading-relaxed">
                {project.strategicTakeaway}
              </p>
            </div>
          </section>

          {/* Tags */}
          <div className="border-t border-[#292929]/70 pt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono-custom text-xs text-[#666666] mr-2">Discipline Tags:</span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#121212] border border-[#262626] text-[#AAAAAA] font-mono-custom text-xs rounded-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Navigation */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#292929] bg-[#0E0E0E] shrink-0 font-mono-custom text-xs">
          <button
            onClick={() => onSelectProject(prevProject)}
            data-cursor="PREV"
            className="flex items-center gap-2 text-[#AAAAAA] hover:text-[#F4F4F0] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Prev: {prevProject.title}</span>
            <span className="sm:hidden">Previous</span>
          </button>

          <span className="text-[#666666] text-[11px] hidden md:inline">
            Use ← → arrows to navigate • Esc to close
          </span>

          <button
            onClick={() => onSelectProject(nextProject)}
            data-cursor="NEXT"
            className="flex items-center gap-2 text-[#AAAAAA] hover:text-[#F4F4F0] transition-colors"
          >
            <span className="hidden sm:inline">Next: {nextProject.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
