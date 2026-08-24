import React, { useState, useEffect } from 'react';
import { ArrowDown, Compass, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      const formatted = new Intl.DateTimeFormat('en-US', options).format(new Date());
      setCurrentTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('work');
    if (element) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-12 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70"
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono-custom text-[#AAAAAA] border-b border-[#292929]/50 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[#F4F4F0]">
            <MapPin className="w-3.5 h-3.5 text-[#AAAAAA]" />
            {PERSONAL_INFO.location}
          </span>
          <span className="text-[#666666] hidden sm:inline">•</span>
          <span className="hidden sm:inline text-[#AAAAAA]">
            IST {currentTime || '12:00:00 PM'}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[#AAAAAA] font-mono-custom text-[11px] uppercase tracking-wider">
            Active Portfolio • 2026
          </span>
        </div>
      </div>

      {/* Main Hero Centerpiece */}
      <div className="my-auto py-10 lg:py-16">
        <div className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] mb-4 flex items-center gap-2">
          <span>Editorial Profile</span>
          <span className="text-[#666666]">/</span>
          <span className="text-[#F4F4F0]">Volume 1.1</span>
        </div>

        {/* Large Typography: HELLO / I'M RONAV. */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tighter text-[#F4F4F0] leading-[0.95] mb-8 select-none">
          HELLO <span className="text-[#666666] font-extralight">/</span><br />
          <span className="font-normal text-[#F4F4F0]">I'M RONAV.</span>
        </h1>

        {/* Supporting Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-xl lg:text-2xl text-[#AAAAAA] font-light leading-relaxed max-w-3xl">
              {PERSONAL_INFO.subheadline}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end items-start lg:items-end">
            <a
              href="#work"
              onClick={scrollToWork}
              data-cursor="EXPLORE"
              className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#F4F4F0] text-black font-mono-custom text-xs font-semibold tracking-widest uppercase hover:bg-white transition-all duration-200 w-full sm:w-auto"
            >
              <span>EXPLORE WORK</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
            </a>
            
            <a
              href="#about"
              data-cursor="READ"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#292929] bg-[#121212]/60 hover:bg-[#181818] hover:border-[#444444] text-[#AAAAAA] hover:text-[#F4F4F0] font-mono-custom text-xs tracking-wider uppercase transition-all duration-200 w-full sm:w-auto"
            >
              <Compass className="w-3.5 h-3.5 text-[#666666]" />
              <span>Core Philosophy</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Sub-bar */}
      <div className="pt-6 border-t border-[#292929]/50 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-mono-custom text-[#AAAAAA]">
        <div>
          <span className="text-[#666666] block mb-1">CORE IDEA</span>
          <span className="text-[#F4F4F0] text-xs">
            "A portfolio of ideas, projects and curiosity."
          </span>
        </div>
        <div>
          <span className="text-[#666666] block mb-1">FOCUS DISCIPLINES</span>
          <span className="text-[#AAAAAA]">
            Marketing • Strategy • AI • Culture
          </span>
        </div>
        <div className="sm:text-right">
          <span className="text-[#666666] block mb-1">STATUS</span>
          <span className="text-emerald-400/90 flex items-center sm:justify-end gap-1.5">
            <Sparkles className="w-3 h-3" />
            Open for Research & Collaborations
          </span>
        </div>
      </div>
    </section>
  );
};
