import React, { useState } from 'react';
import { PERSONAL_INFO, ABOUT_QUESTIONS } from '../data/portfolioData';
import { ArrowRight, Lightbulb, Sparkles, BookOpen, Layers } from 'lucide-react';

export const About: React.FC = () => {
  const [selectedInquiry, setSelectedInquiry] = useState(0);

  const verifiedStats = [
    { label: "Concept Studies", value: "05", desc: "In-depth research & case studies" },
    { label: "Core Disciplines", value: "04", desc: "Marketing, Strategy, Tech, Design" },
    { label: "Base Location", value: "BOM", desc: "Mumbai, India (Global Perspective)" },
    { label: "Active Volume", value: "2026", desc: "Current portfolio iteration" },
  ];

  return (
    <section id="about" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-16 border-b border-[#292929]/50 pb-6">
        <div>
          <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-2">
            Section 01 // Perspective
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F4F4F0]">
            About & Intellectual Drive
          </h2>
        </div>
        <p className="font-mono-custom text-xs text-[#666666] max-w-xs">
          Communicating who I am, what I think about, and how I approach problem spaces.
        </p>
      </div>

      {/* Main Narrative Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#161616] border border-[#292929] text-[#AAAAAA] text-xs font-mono-custom mb-6 rounded-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#F4F4F0]" />
              <span>Core Stance</span>
            </div>
            
            <p className="text-xl sm:text-2xl text-[#F4F4F0] font-light leading-relaxed mb-6 font-editorial italic">
              "The website itself should become part of the portfolio — not merely a container for it."
            </p>
            
            <div className="space-y-4 text-base text-[#AAAAAA] font-light leading-relaxed">
              {PERSONAL_INFO.aboutNarrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-[#292929]/60 flex items-center justify-between font-mono-custom text-xs text-[#666666]">
            <span>EXPLORING IDEAS & BEHAVIOR</span>
            <span>MUMBAI ↔ GLOBAL</span>
          </div>
        </div>

        {/* Interactive Inquiry Matrix ("What I think about") */}
        <div className="lg:col-span-6 bg-[#0E0E0E] border border-[#292929] p-6 sm:p-8 rounded-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#292929] pb-4 mb-6">
              <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] flex items-center gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-[#F4F4F0]" />
                Inquiry Pillars
              </span>
              <span className="font-mono-custom text-[11px] text-[#666666]">
                0{selectedInquiry + 1} / 0{ABOUT_QUESTIONS.length}
              </span>
            </div>

            {/* Pillar Selector Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {ABOUT_QUESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedInquiry(idx)}
                  data-cursor="INSPECT"
                  className={`px-3 py-1.5 text-xs font-mono-custom transition-all rounded-sm text-left ${
                    selectedInquiry === idx
                      ? 'bg-[#F4F4F0] text-black font-medium shadow-sm'
                      : 'bg-[#161616] text-[#AAAAAA] hover:text-[#F4F4F0] hover:bg-[#202020] border border-[#292929]'
                  }`}
                >
                  {item.q.length > 25 ? `${item.q.substring(0, 25)}...` : item.q}
                </button>
              ))}
            </div>

            {/* Active Pillar Card */}
            <div className="bg-[#141414] border border-[#262626] p-5 sm:p-6 rounded-sm min-h-[160px] flex flex-col justify-between">
              <div>
                <span className="font-mono-custom text-[10px] text-[#888888] uppercase tracking-wider block mb-2">
                  Pillar Question
                </span>
                <h3 className="text-lg font-normal text-[#F4F4F0] mb-3">
                  {ABOUT_QUESTIONS[selectedInquiry].q}
                </h3>
                <p className="text-sm text-[#AAAAAA] leading-relaxed font-light">
                  {ABOUT_QUESTIONS[selectedInquiry].a}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#292929]/50 flex items-center justify-between text-xs font-mono-custom text-[#666666]">
                <span>Focus Framework</span>
                <button
                  onClick={() => setSelectedInquiry((selectedInquiry + 1) % ABOUT_QUESTIONS.length)}
                  className="hover:text-[#F4F4F0] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Next inquiry</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#292929]/40 flex items-center gap-2 text-xs font-mono-custom text-[#666666]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive thesis notes based on independent research</span>
          </div>
        </div>
      </div>

      {/* Verified Portfolio Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {verifiedStats.map((stat, idx) => (
          <div
            key={idx}
            className="p-5 sm:p-6 bg-[#0E0E0E] border border-[#292929] hover:border-[#444444] transition-colors rounded-sm group"
          >
            <span className="font-mono-custom text-2xl sm:text-4xl font-light text-[#F4F4F0] block mb-2 group-hover:translate-x-1 transition-transform">
              {stat.value}
            </span>
            <span className="font-mono-custom text-xs font-medium uppercase tracking-wider text-[#AAAAAA] block mb-1">
              {stat.label}
            </span>
            <span className="text-xs text-[#666666] block font-light leading-snug">
              {stat.desc}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
