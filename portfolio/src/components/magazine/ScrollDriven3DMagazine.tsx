import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { ArsenalSection } from '../sections/ArsenalSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { EducationSection } from '../sections/EducationSection';
import { InternshipSection } from '../sections/InternshipSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { StickyNoteWall } from '../sections/StickyNoteWall';
import { ContactSection } from '../sections/ContactSection';
import { soundManager } from '../../lib/audio-fx';
import { ArrowDown, Volume2, VolumeX, Download, FileText, FolderArchive } from 'lucide-react';

interface MagazinePageConfig {
  id: string;
  pageNumber: number;
  label: string;
  subtitle: string;
  theme: 'dark' | 'paper';
  component: React.ReactNode;
}

interface ScrollDriven3DMagazineProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeSection: string;
  onActiveSectionChange: (sectionId: string) => void;
}

export const ScrollDriven3DMagazine: React.FC<ScrollDriven3DMagazineProps> = ({
  soundEnabled,
  onToggleSound,
  activeSection,
  onActiveSectionChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState<boolean>(false);
  const lastFlippedRef = useRef<number>(-1);

  const pages: MagazinePageConfig[] = [
    {
      id: 'hero',
      pageNumber: 1,
      label: 'The Cover & Prologue',
      subtitle: 'TAMILSELVAN K · IT UNDERGRADUATE',
      theme: 'dark',
      component: <HeroSection />,
    },
    {
      id: 'about',
      pageNumber: 2,
      label: 'The Profile & Philosophy',
      subtitle: 'AUTOBIOGRAPHICAL SUMMARY',
      theme: 'paper',
      component: <AboutSection />,
    },
    {
      id: 'skills',
      pageNumber: 3,
      label: 'The Technical Arsenal',
      subtitle: 'COMPETENCIES & STACK',
      theme: 'dark',
      component: <ArsenalSection />,
    },
    {
      id: 'projects',
      pageNumber: 4,
      label: 'Curated Works',
      subtitle: 'FEATURED SOFTWARE ARCHITECTURES',
      theme: 'dark',
      component: <ProjectsSection />,
    },
    {
      id: 'education',
      pageNumber: 5,
      label: 'Academic Dossier',
      subtitle: 'INSTITUTIONAL TRANSCRIPTS',
      theme: 'paper',
      component: <EducationSection />,
    },
    {
      id: 'internship',
      pageNumber: 6,
      label: 'Industry Apprenticeship',
      subtitle: 'INFOSYS VIRTUAL INTERNSHIP',
      theme: 'dark',
      component: <InternshipSection />,
    },
    {
      id: 'certifications',
      pageNumber: 7,
      label: 'Official Certificates',
      subtitle: 'VERIFIED ATTESTATIONS & DIPLOMAS',
      theme: 'paper',
      component: <CertificationsSection />,
    },
    {
      id: 'notes',
      pageNumber: 8,
      label: 'Sticky Note Wall',
      subtitle: 'COMMUNITY DISPATCHES & GUESTBOOK',
      theme: 'dark',
      component: <StickyNoteWall />,
    },
    {
      id: 'contact',
      pageNumber: 9,
      label: 'Epilogue & Inquiries',
      subtitle: 'DIRECT CHANNELS & CLOSING',
      theme: 'dark',
      component: <ContactSection />,
    },
  ];

  const totalPages = pages.length;
  // Each page transition occupies 130vh of window scroll
  const scrollDistancePerPage = typeof window !== 'undefined' ? window.innerHeight * 1.3 : 900;
  const totalTrackHeight = (totalPages - 1) * scrollDistancePerPage;

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const progress = Math.max(0, Math.min(totalPages - 1, scrollY / scrollDistancePerPage));
      setScrollProgress(progress);

      const activeIdx = Math.min(totalPages - 1, Math.round(progress));
      const currentId = pages[activeIdx]?.id;
      if (currentId && currentId !== activeSection) {
        onActiveSectionChange(currentId);
      }

      // Check if a page flip boundary is crossed to trigger paper rustle
      const currentFlipInt = Math.floor(progress + 0.5);
      if (currentFlipInt !== lastFlippedRef.current) {
        lastFlippedRef.current = currentFlipInt;
        if (soundEnabled) {
          soundManager.playPageFlipSound();
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollDistancePerPage, totalPages, activeSection, onActiveSectionChange, soundEnabled]);

  const activePageIndex = Math.min(totalPages - 1, Math.floor(scrollProgress));
  const currentPageConfig = pages[activePageIndex] || pages[0];

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${totalTrackHeight + (typeof window !== 'undefined' ? window.innerHeight : 900)}px` }}
    >
      {/* ── STICKY 3D MAGAZINE VIEWPORT ── */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0d0f0d] text-[#F7F3E9] z-10 select-none">
        {/* Top Magazine Header Info Strip */}
        <div className="relative z-30 w-full bg-[#111411]/90 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-2.5 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="font-serif text-sm font-bold tracking-wider text-[#FDFBF6]">
              TAMILSELVAN K
            </span>
            <span className="hidden sm:inline text-[#B78A53] tracking-widest uppercase text-[10px] border-l border-white/15 pl-2">
              ISSUE 01 / VOL. 2026
            </span>
          </div>

          {/* Current Page Indicator */}
          <div className="flex items-center gap-2">
            <span className="text-[#B78A53] font-bold">PAGE 0{currentPageConfig.pageNumber}</span>
            <span className="opacity-40">/</span>
            <span className="text-[#A6B29A]">0{totalPages}</span>
            <span className="text-[#B78A53]">·</span>
            <span className="font-sans uppercase tracking-wider text-[11px] text-[#FDFBF6]">
              {currentPageConfig.label}
            </span>
          </div>

          <div className="relative flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setDownloadMenuOpen((prev) => !prev)}
                className="px-2.5 py-1 rounded-sm border border-[#B78A53]/40 bg-[#B78A53]/15 hover:bg-[#B78A53] text-[#F7F3E9] hover:text-[#111411] transition-colors cursor-pointer flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider"
                title="Download portfolio files"
                aria-expanded={downloadMenuOpen}
                aria-label="Download files"
              >
                <Download size={13} />
                <span className="hidden sm:inline">Download</span>
              </button>

              {downloadMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 bg-[#111411] border border-white/20 rounded-sm shadow-2xl py-1.5 z-50 text-left"
                >
                  <a
                    href="/tamilselvan-k-portfolio.zip"
                    download="tamilselvan-k-portfolio.zip"
                    onClick={() => setDownloadMenuOpen(false)}
                    className="flex items-start gap-2.5 px-3.5 py-2.5 hover:bg-[#173C32] text-[#F7F3E9] transition-colors"
                  >
                    <FolderArchive size={15} className="text-[#B78A53] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold">Portfolio Source (.zip)</span>
                      <span className="block text-[10px] text-[#A6B29A]">Complete React project &amp; assets</span>
                    </div>
                  </a>
                  <a
                    href="/Tamilselvan_K_Resume.html"
                    download="Tamilselvan_K_Resume.html"
                    onClick={() => setDownloadMenuOpen(false)}
                    className="flex items-start gap-2.5 px-3.5 py-2.5 hover:bg-[#173C32] text-[#F7F3E9] transition-colors border-t border-white/10"
                  >
                    <FileText size={15} className="text-[#B78A53] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold">Curriculum Vitae (.html)</span>
                      <span className="block text-[10px] text-[#A6B29A]">Print-ready editorial resume</span>
                    </div>
                  </a>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              className="p-1 rounded-sm text-[#A6B29A] hover:text-[#B78A53] transition-colors cursor-pointer"
              title={soundEnabled ? 'Paper sound active' : 'Paper sound muted'}
              aria-label="Toggle paper sound"
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
          </div>
        </div>

        {/* ── 3D MAGAZINE BOOK CONTAINER ── */}
        <div className="magazine-viewport relative flex-1 w-full max-w-7xl mx-auto my-2 md:my-4 px-2 sm:px-6 md:px-10 flex items-center justify-center">
          <div className="relative w-full h-[85vh] md:h-[86vh] rounded-sm overflow-hidden flex shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/15 bg-[#111411]">
            {/* Authentic Central Spine Crease on Left Edge */}
            <div className="magazine-book-spine" />

            {/* Left Edge Stack: Paper Thickness Grows as Pages are Turned */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-3 magazine-edge-stack border-r border-black/30 z-30 pointer-events-none select-none transition-opacity duration-300"
              style={{
                opacity: Math.min(1, 0.2 + (scrollProgress / totalPages) * 0.8),
              }}
            />

            {/* Right Edge Stack: Paper Thickness Shrinks as Pages are Turned */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 bottom-0 w-3 magazine-edge-stack border-l border-black/30 z-30 pointer-events-none select-none transition-opacity duration-300"
              style={{
                opacity: Math.min(1, 0.2 + ((totalPages - scrollProgress) / totalPages) * 0.8),
              }}
            />

            {/* ── RENDER STACK OF 3D PAGES ── */}
            {pages.map((page, idx) => {
              // Calculate page turn angle:
              // progress < idx: page is flat on the right (0 deg)
              // progress between idx and idx + 1: page is turning from 0 deg to -180 deg
              // progress > idx + 1: page is turned on the left (-180 deg)
              const pageTurnProgress = Math.max(0, Math.min(1, scrollProgress - idx));
              const isTurning = pageTurnProgress > 0 && pageTurnProgress < 1;
              const isTurned = pageTurnProgress >= 1;
              const isCurrentOrUpcoming = idx >= activePageIndex && idx <= activePageIndex + 1;

              // Don't render pages that are buried deep under the stack for performance
              if (idx < activePageIndex - 1 || idx > activePageIndex + 2) {
                return null;
              }

              // Realistic 3D rotation angle
              const rotateY = -pageTurnProgress * 180;
              // Subtle paper bending curvature during the turn
              const curlZ = Math.sin(pageTurnProgress * Math.PI) * -3.5;
              const skewY = Math.sin(pageTurnProgress * Math.PI) * -2;
              const liftZ = Math.sin(pageTurnProgress * Math.PI) * 140; // Lifts toward viewer

              // Dynamic shadow calculation
              const shadowOpacity = Math.sin(pageTurnProgress * Math.PI) * 0.6;

              return (
                <div
                  key={page.id}
                  id={page.id}
                  className="absolute inset-0 w-full h-full"
                  style={{
                    transformOrigin: '0% 50%',
                    transform: `rotateY(${rotateY}deg) rotateZ(${curlZ}deg) skewY(${skewY}deg) translateZ(${liftZ}px)`,
                    transformStyle: 'preserve-3d',
                    zIndex: isTurning
                      ? 25
                      : isTurned
                      ? idx
                      : totalPages - idx + 10,
                    pointerEvents: isTurning ? 'none' : isTurned ? 'none' : 'auto',
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {/* ── FRONT FACE OF PAGE ── */}
                  <div
                    className={`relative w-full h-full overflow-y-auto overflow-x-hidden ${
                      page.theme === 'dark'
                        ? 'bg-dark-texture text-[#F7F3E9]'
                        : 'bg-paper-texture text-[#111411]'
                    }`}
                  >
                    {/* Page Header Strip inside publication */}
                    <div
                      className={`sticky top-0 z-20 w-full px-6 py-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest border-b backdrop-blur-md ${
                        page.theme === 'dark'
                          ? 'bg-[#111411]/90 border-white/10 text-[#A6B29A]'
                          : 'bg-[#F7F3E9]/90 border-[#EAE1D1] text-[#173C32]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>FOLIO PAGE</span>
                        <span className="font-bold text-[#B78A53]">0{page.pageNumber}</span>
                        <span>/</span>
                        <span className="font-semibold">{page.label}</span>
                      </div>
                      <div className="hidden sm:flex items-center gap-3 text-[9px] opacity-70">
                        <span>TAMILSELVAN K MONOGRAPH</span>
                        <span>·</span>
                        <span>{page.subtitle}</span>
                      </div>
                    </div>

                    {/* Section Content */}
                    <div className="relative z-10">{page.component}</div>

                    {/* Dynamic Lighting Shadow Overlay during 3D turn */}
                    {isTurning && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none z-30 transition-opacity"
                        style={{
                          background: `linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,${shadowOpacity}) 100%)`,
                        }}
                      />
                    )}

                    {/* Page Footer Inside Publication */}
                    <div
                      className={`w-full px-6 py-4 flex items-center justify-between text-xs font-mono border-t mt-12 ${
                        page.theme === 'dark'
                          ? 'bg-[#111411]/50 border-white/10 text-[#A6B29A]'
                          : 'bg-[#FDFBF6] border-[#EAE1D1] text-[#111411]/70'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[#B78A53] font-bold">0{page.pageNumber}</span>
                        <span>/</span>
                        <span>0{totalPages}</span>
                      </div>

                      {idx < totalPages - 1 && (
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B78A53] opacity-80">
                          <span>Scroll to Turn Page</span>
                          <ArrowDown size={13} className="animate-bounce" />
                        </div>
                      )}
                    </div>

                    {/* Interactive Dog-Eared Corner Hint */}
                    {idx < totalPages - 1 && (
                      <div
                        className="page-corner-curl"
                        title="Scroll down to turn page"
                      />
                    )}
                  </div>

                  {/* ── REVERSE BACK FACE OF PAGE (Visible when flipped past 90 degrees) ── */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full bg-[#EAE1D1] p-8 flex flex-col justify-between border-r border-[#B78A53]/30 pointer-events-none select-none"
                    style={{
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                      boxShadow: 'inset -20px 0 40px rgba(0,0,0,0.2)',
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#173C32]/60 uppercase border-b border-[#111411]/10 pb-4">
                      <span>TAMILSELVAN K MONOGRAPH</span>
                      <span>PAGE 0{page.pageNumber} VERSO</span>
                    </div>

                    <div className="text-center opacity-30 my-auto">
                      <p className="font-serif text-5xl font-bold tracking-widest text-[#173C32]">
                        TK
                      </p>
                      <p className="font-mono text-xs uppercase tracking-widest mt-2 text-[#173C32]">
                        EDITORIAL FOLIO · VOL. 2026
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[#173C32]/60 border-t border-[#111411]/10 pt-4">
                      <span>ISSUE 01</span>
                      <span>KARUR, TAMIL NADU</span>
                    </div>

                    {/* Back face dynamic lighting */}
                    {isTurning && (
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(to left, rgba(0,0,0,0.3) 0%, rgba(0,0,0,${shadowOpacity * 0.7}) 100%)`,
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── BOTTOM READING PROGRESS & PAGE TICKER ── */}
        <div className="relative z-30 w-full bg-[#111411]/90 backdrop-blur-md border-t border-white/10 px-4 md:px-8 py-2 flex items-center justify-between text-xs font-mono text-[#A6B29A]">
          <div className="flex items-center gap-3">
            <span>SCROLL DRIVEN 3D PAGE TURN</span>
            <span className="text-[#B78A53]">·</span>
            <span className="hidden sm:inline">Use mouse wheel, trackpad, or swipe to turn pages</span>
          </div>

          {/* Interactive Progress Ribbon */}
          <div className="flex items-center gap-2">
            <div className="w-24 sm:w-36 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#B78A53] to-[#d4a366] transition-[width] duration-75"
                style={{ width: `${(scrollProgress / (totalPages - 1)) * 100}%` }}
              />
            </div>
            <span className="tabular-nums font-bold text-[#FDFBF6]">
              {Math.round((scrollProgress / (totalPages - 1)) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
