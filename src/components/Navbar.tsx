import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Search } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['hero', 'work', 'about', 'skills', 'journey', 'beyond', 'currently', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#292929]/80 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Zone 1: Brand title, one line */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            data-cursor="TOP"
            className="group flex items-center gap-2 text-sm tracking-widest font-mono-custom uppercase text-[#F4F4F0] font-medium whitespace-nowrap shrink-0 hover:text-neutral-300 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#F4F4F0] group-hover:scale-125 transition-transform" />
            RONAV MEHTA
          </a>

          {/* Zone 2: 4-6 Nav links, 1-2 word labels, single-line */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  data-cursor="GO"
                  className={`text-xs uppercase tracking-widest font-mono-custom transition-colors relative py-1 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#F4F4F0] font-medium' : 'text-[#AAAAAA] hover:text-[#F4F4F0]'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#F4F4F0] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1-2 Primary actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSearch}
              data-cursor="SEARCH"
              className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-sm border border-[#292929] bg-[#121212] text-[#AAAAAA] hover:text-[#F4F4F0] hover:border-[#444444] text-xs font-mono-custom transition-all"
              title="Search Portfolio (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden lg:inline text-[11px] text-[#666666]">⌘K</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              data-cursor="TALK"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F4F4F0] text-black text-xs font-mono-custom font-medium uppercase tracking-wider rounded-sm hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#AAAAAA] hover:text-[#F4F4F0] border border-[#292929] rounded-sm bg-[#121212]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[57px] z-30 bg-[#080808]/95 backdrop-blur-xl border-b border-[#292929] md:hidden px-6 py-8 flex flex-col justify-between">
          <div className="flex flex-col gap-6">
            <div className="text-[11px] uppercase tracking-widest font-mono-custom text-[#666666] border-b border-[#292929] pb-2">
              Navigation
            </div>
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="flex items-center justify-between text-xl font-light text-[#F4F4F0] hover:text-white transition-colors"
              >
                <span>{link.name}</span>
                <span className="font-mono-custom text-xs text-[#666666]">0{idx + 1}</span>
              </a>
            ))}
          </div>

          <div className="pt-8 border-t border-[#292929] flex flex-col gap-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-sm border border-[#292929] bg-[#121212] text-[#AAAAAA] text-xs font-mono-custom"
            >
              <Search className="w-4 h-4" />
              <span>Search Portfolio Index</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#F4F4F0] text-black text-xs font-mono-custom font-medium uppercase tracking-wider rounded-sm"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
