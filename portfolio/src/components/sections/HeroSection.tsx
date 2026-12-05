import React from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import { ArrowDown, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { identity, contact, images } = portfolioData;

  const scrollToSection = (id: string) => {
    const sectionIds = portfolioData.navigation.map((n) => n.href.replace('#', ''));
    const pageIndex = sectionIds.indexOf(id);

    if (pageIndex !== -1 && typeof window !== 'undefined') {
      const scrollDistancePerPage = window.innerHeight * 1.3;
      const targetY = pageIndex * scrollDistancePerPage;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      aria-label="Cinematic Opening Hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#111411] text-[#F7F3E9] pt-20 lg:pt-0"
    >
      {/* ── BACKGROUND PHOTOGRAPHY WITH CINEMATIC SCRIM ── */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          src={images.hero}
          alt="Majestic mountain landscape at golden hour with morning mist"
          className="w-full h-full object-cover object-center filter brightness-75 contrast-105 transform scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Cinematic dark overlays ensuring WCAG AA legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111411] via-[#111411]/60 to-[#111411]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(17,20,17,0.7)_100%)]" />
      </div>

      {/* ── TOP EDITORIAL MASTHEAD STRIP ── */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pt-8 lg:pt-12 flex justify-between items-start border-b border-white/10 pb-6">
        <div>
          <span className="font-mono text-xs text-[#B78A53] tracking-widest uppercase">
            {identity.editorialVolume}
          </span>
          <p className="text-xs text-[#A6B29A] mt-1 tracking-wide">
            {identity.location} · {identity.subtitle}
          </p>
        </div>

        {/* Handwritten marginalia */}
        <div className="hidden sm:block text-right">
          <span className="font-hand text-xl text-[#B78A53] rotate-[-2deg] inline-block">
            {identity.editorialMotto}
          </span>
          <p className="text-[11px] text-[#A6B29A]/80 font-mono tracking-wider">
            PORTFOLIO MONOGRAPH
          </p>
        </div>
      </div>

      {/* ── MAIN EDITORIAL CENTERPIECE ── */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-12 md:py-16 max-w-5xl">
        {/* Kicker */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B78A53] font-semibold">
            {identity.subtitle}
          </span>
          <span className="h-[1px] w-12 bg-[#B78A53]/50" />
          <span className="hidden md:inline-block font-hand text-lg text-[#EAE1D1]/90">
            Karur, TN ↗ Global
          </span>
        </div>

        {/* Oversized Serif Headline */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#FDFBF6] leading-[0.95] mb-6">
          TAMILSELVAN K
        </h1>

        {/* Main Statement */}
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#EAE1D1] font-normal leading-snug max-w-3xl mb-6">
          {identity.heroHeadline}
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg text-[#A6B29A] max-w-2xl leading-relaxed mb-10 font-sans">
          {identity.heroSubheadline}
        </p>

        {/* CTAs and Social Row */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="px-6 py-3.5 bg-[#F7F3E9] text-[#111411] hover:bg-[#B78A53] hover:text-[#111411] font-semibold text-sm tracking-wide rounded transition-all duration-200 flex items-center gap-2 group cursor-pointer shadow-lg"
          >
            <span>View My Work</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="px-6 py-3.5 border border-white/25 text-[#F7F3E9] hover:bg-white/10 hover:border-white/50 font-medium text-sm tracking-wide rounded transition-all duration-200 cursor-pointer"
          >
            Let's Connect
          </button>

          {/* Social Quick Links */}
          <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-white/20">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tamilselvan K on LinkedIn"
              className="p-2.5 rounded-full text-[#A6B29A] hover:text-[#F7F3E9] hover:bg-white/10 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tamilselvan K on GitHub"
              className="p-2.5 rounded-full text-[#A6B29A] hover:text-[#F7F3E9] hover:bg-white/10 transition-colors"
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email Tamilselvan K"
              className="p-2.5 rounded-full text-[#A6B29A] hover:text-[#F7F3E9] hover:bg-white/10 transition-colors"
              title={contact.email}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* ── BOTTOM EDITORIAL FOOTER & SCROLL INDICATOR ── */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/10 text-xs text-[#A6B29A]">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[#B78A53]">SECTION 01</span>
          <span aria-hidden="true">·</span>
          <span>PROLOGUE &amp; VISION</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">TAMIL NADU, INDIA</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group flex items-center gap-2 text-[#EAE1D1] hover:text-[#B78A53] transition-colors cursor-pointer py-1"
          aria-label="Scroll down to About section"
        >
          <span className="text-xs uppercase tracking-widest font-mono">Explore Monograph</span>
          <ArrowDown size={14} className="animate-bounce text-[#B78A53]" />
        </button>
      </div>

      {/* Bottom Page Curl Shadow */}
      <div className="page-curl-divider" />
    </section>
  );
};
