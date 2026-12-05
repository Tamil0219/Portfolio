import React from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import { MapPin, GraduationCap, Languages, Quote, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { identity, images } = portfolioData;

  return (
    <div
      aria-label="About Tamilselvan K"
      className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto mb-16 md:mb-20">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 02</span>
          <span aria-hidden="true">/</span>
          <span>THE PROFILE</span>
          <span aria-hidden="true">/</span>
          <span>AUTOBIOGRAPHICAL SUMMARY</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#111411]/15 pb-8">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#111411] tracking-tight">
              Hello, I'm Tamilselvan K
            </h2>
            <p className="text-sm font-mono text-[#173C32] mt-2 tracking-wide uppercase">
              {identity.role}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-hand text-2xl text-[#173C32] rotate-[-2deg]">
              Code with intention &amp; clarity.
            </span>
          </div>
        </div>
      </div>

      {/* ── EDITORIAL GRID: PORTRAIT + EDITORIAL COPY + INFO CARDS ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Taped Editorial Portrait Card (col-span-5) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-md bg-[#FDFBF6] p-4 pb-6 rounded-sm shadow-[0_12px_32px_rgba(17,20,17,0.08)] border border-[#EAE1D1] transform rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
            {/* Washi tape decoration at top */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#EAE1D1]/80 backdrop-blur-sm shadow-sm border border-black/5 transform rotate-[1.5deg] z-10 pointer-events-none"
            />

            {/* Photo */}
            <div className="overflow-hidden rounded-sm aspect-[3/4] bg-[#EAE1D1]">
              <img
                src={images.aboutPortrait}
                alt="Editorial portrait of Tamilselvan K working at desk"
                className="w-full h-full object-cover filter contrast-[1.02] hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>

            {/* Caption */}
            <div className="mt-4 pt-3 border-t border-[#EAE1D1] flex items-center justify-between text-xs text-[#111411]/70">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#173C32]">
                Karur Studio Setup
              </span>
              <span className="font-hand text-base text-[#B78A53]">
                Tamilselvan K
              </span>
            </div>
          </div>

          {/* Quick quote note under photo */}
          <div className="mt-6 text-center max-w-xs">
            <p className="font-hand text-lg text-[#173C32]">
              "Building systems that adapt, compute, and empower."
            </p>
          </div>
        </div>

        {/* Right: Narrative Summary & Structured Information Cards (col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Main Professional Paragraph */}
          <div className="space-y-4">
            <p className="text-xl sm:text-2xl font-serif text-[#111411] leading-relaxed font-medium">
              Dedicated B.Tech Information Technology student with hands-on experience through Infosys Virtual Internship and knowledge of Java and Python development.
            </p>
            <p className="text-base text-[#111411]/80 leading-relaxed font-sans">
              Skilled in problem-solving, software development, and web technologies. Passionate about building intelligent systems and contributing to innovative projects that create tangible value.
            </p>
          </div>

          {/* Information Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {/* Location Card */}
            <div className="bg-[#FDFBF6] border border-[#EAE1D1] rounded p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B78A53] uppercase mb-1">
                <MapPin size={14} />
                <span>Location</span>
              </div>
              <p className="font-serif text-base font-bold text-[#111411]">
                Karur, Tamil Nadu
              </p>
              <p className="text-xs text-[#111411]/60 mt-0.5">India · IST (UTC+5:30)</p>
            </div>

            {/* Education Card */}
            <div className="bg-[#FDFBF6] border border-[#EAE1D1] rounded p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B78A53] uppercase mb-1">
                <GraduationCap size={14} />
                <span>Education</span>
              </div>
              <p className="font-serif text-base font-bold text-[#111411]">
                B.Tech IT
              </p>
              <p className="text-xs text-[#111411]/60 mt-0.5">2023 – 2027 · CGPA 7.5</p>
            </div>

            {/* Languages Card */}
            <div className="bg-[#FDFBF6] border border-[#EAE1D1] rounded p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B78A53] uppercase mb-1">
                <Languages size={14} />
                <span>Languages</span>
              </div>
              <p className="font-serif text-base font-bold text-[#111411]">
                English · Tamil
              </p>
              <p className="text-xs text-[#111411]/60 mt-0.5">Bilingual Proficiency</p>
            </div>
          </div>

          {/* High-Contrast Quote Card */}
          <div className="relative bg-[#173C32] text-[#F7F3E9] p-6 sm:p-8 rounded-sm shadow-md border border-[#111411]/30 overflow-hidden">
            <Quote
              size={56}
              className="absolute -bottom-3 -right-3 text-white/5 pointer-events-none"
            />
            <div className="flex items-center gap-2 text-xs font-mono text-[#B78A53] uppercase tracking-wider mb-3">
              <Sparkles size={14} />
              <span>Core Philosophy</span>
            </div>
            <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#FDFBF6] italic">
              "{identity.quote}"
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-[#A6B29A] font-mono border-t border-white/10 pt-3">
              <span>TAMILSELVAN K</span>
              <span>ENGINEERING PRINCIPLE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
