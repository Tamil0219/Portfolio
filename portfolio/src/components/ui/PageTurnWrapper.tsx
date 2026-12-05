import React, { useRef, useEffect, useState } from 'react';
import { soundManager } from '../../lib/audio-fx';

interface PageTurnSectionProps {
  id: string;
  pageNumber: string;
  pageTitle: string;
  nextSectionId?: string;
  nextPageTitle?: string;
  children: React.ReactNode;
  theme?: 'dark' | 'paper';
}

export const PageTurnSection: React.FC<PageTurnSectionProps> = ({
  id,
  pageNumber,
  pageTitle,
  nextSectionId,
  nextPageTitle,
  children,
  theme = 'paper',
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isIntersecting) {
          setIsIntersecting(true);
          // Play subtle paper rustle sound when a new page is turned into
          soundManager.playTactileClick();
        } else if (!entry.isIntersecting) {
          setIsIntersecting(false);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isIntersecting]);

  const handleTurnToNext = () => {
    if (nextSectionId) {
      const el = document.getElementById(nextSectionId);
      if (el) {
        soundManager.playTactileClick();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isDark = theme === 'dark';

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`page-section relative w-full overflow-hidden transition-all duration-700 ease-out ${
        isDark ? 'bg-dark-texture text-[#F7F3E9]' : 'bg-paper-texture text-[#111411]'
      } ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-95'}`}
      style={{
        boxShadow: isDark
          ? '0 -20px 40px -15px rgba(0,0,0,0.7), 0 20px 40px -15px rgba(0,0,0,0.7)'
          : '0 -15px 35px -10px rgba(0,0,0,0.1), 0 15px 35px -10px rgba(0,0,0,0.1)',
      }}
    >
      {/* Top Page Curl Shadow */}
      <div className="page-curl-top" />

      {/* Multi-layered paper stacked edge lines on the right (giving book thickness depth) */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute right-0 top-0 bottom-0 w-3 pointer-events-none select-none z-30"
        style={{
          background: isDark
            ? 'repeating-linear-gradient(to right, #173C32, #173C32 1px, #111411 2px, #111411 3px)'
            : 'repeating-linear-gradient(to right, #EAE1D1, #EAE1D1 1px, #FDFBF6 2px, #FDFBF6 3px)',
          borderLeft: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
        }}
      />

      {/* Top Editorial Folio Page Marker */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pt-6 flex items-center justify-between text-[11px] font-mono tracking-widest uppercase opacity-60 border-b border-current/10 pb-3">
        <div className="flex items-center gap-2">
          <span>FOLIO PAGE</span>
          <span className="font-bold text-[#B78A53]">{pageNumber}</span>
          <span aria-hidden="true">/</span>
          <span>{pageTitle}</span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <span>TAMILSELVAN K — IT MONOGRAPH</span>
          <span aria-hidden="true">·</span>
          <span>VOL. 2026</span>
        </div>
      </div>

      {/* Main Section Content */}
      <div className="relative z-10">{children}</div>

      {/* Bottom Page Turn Peel / Dog-Ear Tab */}
      {nextSectionId && (
        <div className="relative z-20 w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pb-8 pt-4 flex items-center justify-between border-t border-current/10">
          <div className="text-[11px] font-mono opacity-50">
            End of Page {pageNumber}
          </div>

          <button
            type="button"
            onClick={handleTurnToNext}
            className={`group flex items-center gap-2 text-xs font-mono tracking-wider uppercase px-4 py-2 rounded-sm border transition-all duration-300 cursor-pointer shadow-sm ${
              isDark
                ? 'bg-[#173C32]/60 hover:bg-[#B78A53] hover:text-[#111411] border-white/20 text-[#F7F3E9]'
                : 'bg-[#FDFBF6] hover:bg-[#173C32] hover:text-[#F7F3E9] border-[#EAE1D1] text-[#111411]'
            }`}
            title={`Turn to Page ${pageNumber === '09' ? '01' : parseInt(pageNumber, 10) + 1}: ${nextPageTitle}`}
          >
            <span>Turn Page to {nextPageTitle}</span>
            <span className="inline-block transform group-hover:translate-x-1 group-hover:rotate-12 transition-transform duration-200">
              📄 ↘
            </span>
          </button>
        </div>
      )}

      {/* Bottom Page Curl Shadow */}
      <div className="page-curl-divider" />
    </section>
  );
};
