import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 sm:px-8 max-w-7xl mx-auto text-xs font-mono-custom text-[#AAAAAA]">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#292929]/50">
        <div className="space-y-1">
          <div className="text-sm font-normal text-[#F4F4F0] tracking-wider uppercase">
            RONAV MEHTA / PERSONAL PORTFOLIO
          </div>
          <div className="text-[#666666] text-[11px]">
            Designed with dark editorial minimalism & zero backend overhead.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="text-[#888888]">
            <span className="text-[#555555]">BUILD:</span> v1.1-2026
          </div>
          <div className="text-[#888888]">
            <span className="text-[#555555]">LOC:</span> Mumbai, IN
          </div>
          <button
            onClick={scrollToTop}
            data-cursor="TOP"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#292929] hover:border-[#444444] bg-[#121212] text-[#F4F4F0] hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[#666666] text-[11px]">
        <div>
          © 2026 RONAV MEHTA. All rights reserved.
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400/80">
          <Sparkles className="w-3 h-3" />
          <span>Curiosity • Strategy • Craft</span>
        </div>
      </div>
    </footer>
  );
};
