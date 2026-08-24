import React, { useState } from 'react';
import { INTEREST_TILES } from '../data/portfolioData';
import { Music, Palette, Cpu, Activity, Compass, Film, ArrowUpRight, Sparkles } from 'lucide-react';
import { InterestTile } from '../types';

export const BeyondResume: React.FC = () => {
  const [activeTileId, setActiveTileId] = useState<string | null>(null);

  const getTileIcon = (id: string) => {
    switch (id) {
      case 'music':
        return <Music className="w-4 h-4" />;
      case 'design':
        return <Palette className="w-4 h-4" />;
      case 'technology':
        return <Cpu className="w-4 h-4" />;
      case 'fitness':
        return <Activity className="w-4 h-4" />;
      case 'travel':
        return <Compass className="w-4 h-4" />;
      case 'culture':
        return <Film className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <section id="beyond" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 border-b border-[#292929]/50 pb-6">
        <div>
          <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-2">
            Section 05 // Sensibility
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F4F4F0]">
            Beyond the Resume
          </h2>
        </div>
        <p className="font-mono-custom text-xs text-[#666666] max-w-xs">
          Interactive interest tiles reflecting cultural diet, design obsessions, and daily pursuits.
        </p>
      </div>

      {/* Tiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INTEREST_TILES.map((tile) => {
          const isSelected = activeTileId === tile.id;
          return (
            <div
              key={tile.id}
              onClick={() => setActiveTileId(isSelected ? null : tile.id)}
              data-cursor="EXPAND"
              className={`p-6 sm:p-7 rounded-sm border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                isSelected
                  ? 'bg-[#141414] border-[#F4F4F0] -translate-y-1.5 shadow-xl'
                  : 'bg-[#0E0E0E] border-[#242424] hover:border-[#444444] hover:-translate-y-1 hover:bg-[#121212]'
              }`}
            >
              <div>
                {/* Top Tile Metadata */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`p-2 rounded-sm ${isSelected ? 'bg-[#262626] text-[#F4F4F0]' : 'bg-[#181818] text-[#888888] group-hover:text-[#F4F4F0]'}`}>
                    {getTileIcon(tile.id)}
                  </span>
                  <span className="font-mono-custom text-[11px] uppercase tracking-wider text-[#666666] group-hover:text-[#AAAAAA]">
                    {tile.category}
                  </span>
                </div>

                <h3 className="text-2xl font-light text-[#F4F4F0] mb-1">
                  {tile.headline}
                </h3>
                <p className="font-mono-custom text-xs text-[#AAAAAA] mb-4">
                  {tile.shortDesc}
                </p>

                <p className="text-xs sm:text-sm text-[#888888] font-light leading-relaxed mb-6">
                  {tile.expandedDetails.curation}
                </p>

                {/* Expanded Details or Favorite Lists */}
                {isSelected && (
                  <div className="pt-4 border-t border-[#262626] space-y-4 animate-in fade-in duration-200">
                    <div>
                      <span className="font-mono-custom text-[10px] uppercase tracking-wider text-[#666666] block mb-2">
                        Key Influences & Artifacts
                      </span>
                      <ul className="space-y-1">
                        {tile.expandedDetails.favorites.map((fav, fIdx) => (
                          <li key={fIdx} className="text-xs text-[#F4F4F0] font-light flex items-center gap-1.5">
                            <span className="text-[#666666] font-mono-custom">•</span>
                            <span>{fav}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 bg-[#0A0A0A] border border-[#1F1F1F] rounded-sm">
                      <span className="font-mono-custom text-[10px] uppercase tracking-wider text-amber-300/80 block mb-1">
                        Perspective Note
                      </span>
                      <p className="text-xs text-[#AAAAAA] italic font-editorial">
                        "{tile.expandedDetails.insight}"
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-[#1C1C1C] flex items-center justify-between text-xs font-mono-custom text-[#666666]">
                <span className="text-[11px]">
                  {isSelected ? 'Tap to close' : 'Click to inspect curation'}
                </span>
                <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isSelected ? 'rotate-90 text-[#F4F4F0]' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'}`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
