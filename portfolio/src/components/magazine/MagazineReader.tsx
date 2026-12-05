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
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  List,
  Volume2,
  VolumeX,
  Sparkles,
  Maximize2,
  RotateCcw,
  Compass,
} from 'lucide-react';

export interface MagazinePage {
  id: string;
  pageNumber: number;
  label: string;
  tagline: string;
  theme: 'dark' | 'paper';
  component: React.ReactNode;
}

interface MagazineReaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSwitchToScrollMode?: () => void;
}

export const MagazineReader: React.FC<MagazineReaderProps> = ({
  soundEnabled,
  onToggleSound,
  onSwitchToScrollMode,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipDirection, setFlipDirection] = useState<'forward' | 'backward'>('forward');
  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pageContentRef = useRef<HTMLDivElement>(null);

  const pages: MagazinePage[] = [
    {
      id: 'hero',
      pageNumber: 1,
      label: 'The Cover & Prologue',
      tagline: 'TAMILSELVAN K · IT UNDERGRADUATE',
      theme: 'dark',
      component: <HeroSection />,
    },
    {
      id: 'about',
      pageNumber: 2,
      label: 'The Profile & Philosophy',
      tagline: 'AUTOBIOGRAPHICAL SUMMARY',
      theme: 'paper',
      component: <AboutSection />,
    },
    {
      id: 'skills',
      pageNumber: 3,
      label: 'The Technical Arsenal',
      tagline: 'COMPETENCIES & STACK',
      theme: 'dark',
      component: <ArsenalSection />,
    },
    {
      id: 'projects',
      pageNumber: 4,
      label: 'Featured Projects & Folio',
      tagline: 'CURATED SOFTWARE ARCHITECTURES',
      theme: 'dark',
      component: <ProjectsSection />,
    },
    {
      id: 'education',
      pageNumber: 5,
      label: 'Academic Dossier',
      tagline: 'INSTITUTIONAL TRANSCRIPTS',
      theme: 'paper',
      component: <EducationSection />,
    },
    {
      id: 'internship',
      pageNumber: 6,
      label: 'Industry Apprenticeship',
      tagline: 'INFOSYS VIRTUAL INTERNSHIP',
      theme: 'dark',
      component: <InternshipSection />,
    },
    {
      id: 'certifications',
      pageNumber: 7,
      label: 'Official Certificates',
      tagline: 'VERIFIED ATTESTATIONS & DIPLOMAS',
      theme: 'paper',
      component: <CertificationsSection />,
    },
    {
      id: 'notes',
      pageNumber: 8,
      label: 'Sticky Note Wall',
      tagline: 'COMMUNITY DISPATCHES & GUESTBOOK',
      theme: 'dark',
      component: <StickyNoteWall />,
    },
    {
      id: 'contact',
      pageNumber: 9,
      label: 'Epilogue & Inquiries',
      tagline: 'DIRECT CHANNELS & CLOSING',
      theme: 'dark',
      component: <ContactSection />,
    },
  ];

  const totalPages = pages.length;
  const current = pages[currentPage];

  // Turn to a specific page with animation
  const goToPage = (targetIndex: number) => {
    if (targetIndex === currentPage || isFlipping) return;
    if (targetIndex < 0 || targetIndex >= totalPages) return;

    const direction = targetIndex > currentPage ? 'forward' : 'backward';
    setFlipDirection(direction);
    setIsFlipping(true);

    if (soundEnabled) {
      soundManager.playPageFlipSound();
    }

    setTimeout(() => {
      setCurrentPage(targetIndex);
      setIsFlipping(false);
      setTocOpen(false);
      // Reset inner scroll of page
      if (pageContentRef.current) {
        pageContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 450);
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      goToPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  };

  // Keyboard navigation for turning pages
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return; // Don't turn pages while user is typing in forms
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevPage();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToPage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToPage(totalPages - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, isFlipping, totalPages]);

  // Touch swipe support
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextPage();
      } else {
        prevPage();
      }
    }
    touchStartX.current = null;
  };

  const isDark = current.theme === 'dark';

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-screen bg-[#0d0f0d] text-[#F7F3E9] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* ── TOP MAGAZINE HEADER MASTHEAD STRIP ── */}
      <header className="relative z-40 w-full bg-[#111411]/90 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-3 flex items-center justify-between gap-4 text-xs font-mono">
        {/* Left: Magazine Monogram & Issue */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goToPage(0)}
            className="flex items-center gap-2 group cursor-pointer text-[#F7F3E9] hover:text-[#B78A53] transition-colors"
          >
            <span className="font-serif text-lg font-bold tracking-tight">TAMILSELVAN K</span>
            <span className="hidden sm:inline text-[10px] text-[#A6B29A] uppercase tracking-widest border-l border-white/15 pl-2">
              ISSUE 01 / VOL. 2026
            </span>
          </button>
        </div>

        {/* Center: Current Page Progress & Title */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-sm border border-white/10">
            <span className="text-[#B78A53] font-bold">PAGE 0{current.pageNumber}</span>
            <span className="opacity-40">/</span>
            <span className="text-[#A6B29A]">0{totalPages}</span>
            <span className="text-[#B78A53]">·</span>
            <span className="text-[#FDFBF6] font-sans font-medium uppercase tracking-wider text-[11px]">
              {current.label}
            </span>
          </div>
        </div>

        {/* Right: Controls & TOC Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Table of contents Filmstrip Toggle */}
          <button
            type="button"
            onClick={() => setTocOpen(!tocOpen)}
            className={`px-3 py-1.5 rounded-sm border transition-all flex items-center gap-1.5 cursor-pointer text-xs ${
              tocOpen
                ? 'bg-[#B78A53] text-[#111411] border-[#B78A53] font-bold'
                : 'bg-white/5 border-white/10 text-[#A6B29A] hover:text-[#F7F3E9] hover:bg-white/10'
            }`}
            title="Index of Magazine Pages"
          >
            <List size={14} />
            <span className="hidden sm:inline">Index</span>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            className="p-1.5 rounded-sm bg-white/5 border border-white/10 text-[#A6B29A] hover:text-[#B78A53] transition-colors cursor-pointer"
            title={soundEnabled ? 'Paper sound active' : 'Paper sound muted'}
            aria-label="Toggle paper sound"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Switch to Continuous Scroll Option */}
          {onSwitchToScrollMode && (
            <button
              type="button"
              onClick={onSwitchToScrollMode}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-[#A6B29A] hover:text-[#F7F3E9] text-[11px] rounded-sm transition-colors cursor-pointer"
              title="Switch to continuous vertical scroll format"
            >
              <Compass size={13} />
              <span>Scroll Mode</span>
            </button>
          )}
        </div>
      </header>

      {/* ── TABLE OF CONTENTS DRAWER / FILMSTRIP ── */}
      {tocOpen && (
        <div
          role="region"
          aria-label="Magazine Table of Contents"
          className="relative z-40 w-full bg-[#111411] border-b border-white/15 px-4 md:px-8 py-5 shadow-2xl animate-in slide-in-from-top-4 duration-200"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-3 text-xs font-mono text-[#B78A53] uppercase tracking-wider">
              <span>Magazine Table of Contents</span>
              <span className="text-[#A6B29A]">Click to flip directly to any page</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
              {pages.map((p, idx) => {
                const isSelected = idx === currentPage;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => goToPage(idx)}
                    className={`p-2.5 rounded-sm text-left transition-all border cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#B78A53] text-[#111411] border-[#B78A53] font-bold shadow-md'
                        : 'bg-white/5 border-white/10 text-[#A6B29A] hover:bg-white/10 hover:text-[#FDFBF6]'
                    }`}
                  >
                    <span className="font-mono text-xs opacity-75">
                      0{p.pageNumber}
                    </span>
                    <span className="font-serif text-xs truncate block mt-1 font-semibold">
                      {p.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── THE 3D MAGAZINE VIEWPORT ── */}
      <div className="magazine-viewport relative flex-1 w-full max-w-7xl mx-auto my-3 md:my-5 px-2 sm:px-6 md:px-10 flex items-center justify-center">
        {/* Magazine Book Container */}
        <div
          className={`relative w-full h-[85vh] md:h-[86vh] rounded-sm overflow-hidden flex shadow-[0_25px_60px_rgba(0,0,0,0.8)] border border-white/15 transition-all duration-300 ${
            isDark ? 'bg-[#111411]' : 'bg-[#F7F3E9]'
          }`}
        >
          {/* Authentic Book Spine Shadow down the left edge */}
          <div className="magazine-book-spine" />

          {/* Left Stacked Paper Page Edges (showing depth of earlier pages) */}
          {currentPage > 0 && (
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-2.5 magazine-edge-stack border-r border-black/20 z-30 pointer-events-none select-none"
              style={{
                opacity: Math.min(1, 0.4 + (currentPage / totalPages) * 0.6),
              }}
            />
          )}

          {/* Right Stacked Paper Page Edges (showing depth of remaining pages) */}
          {currentPage < totalPages - 1 && (
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 bottom-0 w-2.5 magazine-edge-stack border-l border-black/20 z-30 pointer-events-none select-none"
              style={{
                opacity: Math.min(1, 0.4 + ((totalPages - currentPage) / totalPages) * 0.6),
              }}
            />
          )}

          {/* ── THE CURRENT FLIPPABLE MAGAZINE PAGE ── */}
          <div
            ref={pageContentRef}
            className={`magazine-page-leaf relative w-full h-full overflow-y-auto overflow-x-hidden ${
              isDark ? 'bg-dark-texture text-[#F7F3E9]' : 'bg-paper-texture text-[#111411]'
            }`}
            style={{
              transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
              transform: isFlipping
                ? flipDirection === 'forward'
                  ? 'rotateY(-25deg) scale(0.98)'
                  : 'rotateY(25deg) scale(0.98)'
                : 'rotateY(0deg) scale(1)',
              boxShadow: isFlipping
                ? '0 30px 60px rgba(0,0,0,0.5)'
                : 'none',
            }}
          >
            {/* Page Header Ribbon inside publication */}
            <div
              className={`sticky top-0 z-20 w-full px-6 py-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest border-b backdrop-blur-md ${
                isDark
                  ? 'bg-[#111411]/90 border-white/10 text-[#A6B29A]'
                  : 'bg-[#F7F3E9]/90 border-[#EAE1D1] text-[#173C32]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>FOLIO PAGE</span>
                <span className="font-bold text-[#B78A53]">0{current.pageNumber}</span>
                <span>—</span>
                <span className="font-semibold">{current.label}</span>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-[9px] opacity-70">
                <span>TAMILSELVAN K MONOGRAPH</span>
                <span>·</span>
                <span>{current.tagline}</span>
              </div>
            </div>

            {/* Main Page Section Component */}
            <div className="relative z-10">{current.component}</div>

            {/* Bottom Page Footer inside publication */}
            <div
              className={`w-full px-6 py-4 flex items-center justify-between text-xs font-mono border-t mt-12 ${
                isDark
                  ? 'bg-[#111411]/50 border-white/10 text-[#A6B29A]'
                  : 'bg-[#FDFBF6] border-[#EAE1D1] text-[#111411]/70'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-[#B78A53] font-bold">0{current.pageNumber}</span>
                <span>/</span>
                <span>0{totalPages}</span>
              </div>

              {currentPage < totalPages - 1 && (
                <button
                  type="button"
                  onClick={nextPage}
                  className="group flex items-center gap-2 text-xs uppercase tracking-wider text-[#B78A53] hover:text-[#d4a366] cursor-pointer"
                >
                  <span>Turn to Next Page</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              )}
            </div>

            {/* ── INTERACTIVE DOG-EARED CORNER CURL ── */}
            {currentPage < totalPages - 1 && (
              <div
                onClick={nextPage}
                title={`Turn to Page 0${currentPage + 2}: ${pages[currentPage + 1]?.label}`}
                className="page-corner-curl"
              />
            )}
          </div>
        </div>

        {/* ── FLOATING PREVIOUS PAGE BUTTON (LEFT MARGIN) ── */}
        {currentPage > 0 && (
          <button
            type="button"
            onClick={prevPage}
            disabled={isFlipping}
            aria-label="Turn to previous page"
            className="absolute left-1 sm:left-2 md:left-4 z-40 p-2.5 sm:p-3 rounded-full bg-[#111411]/85 hover:bg-[#B78A53] hover:text-[#111411] text-[#F7F3E9] border border-white/20 shadow-2xl backdrop-blur-md transition-all duration-200 cursor-pointer group"
          >
            <ChevronLeft size={22} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
        )}

        {/* ── FLOATING NEXT PAGE BUTTON (RIGHT MARGIN) ── */}
        {currentPage < totalPages - 1 && (
          <button
            type="button"
            onClick={nextPage}
            disabled={isFlipping}
            aria-label="Turn to next page"
            className="absolute right-1 sm:right-2 md:right-4 z-40 p-2.5 sm:p-3 rounded-full bg-[#111411]/85 hover:bg-[#B78A53] hover:text-[#111411] text-[#F7F3E9] border border-white/20 shadow-2xl backdrop-blur-md transition-all duration-200 cursor-pointer group"
          >
            <ChevronRight size={22} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        )}
      </div>

      {/* ── BOTTOM MAGAZINE READING DOCK / TOOLBAR ── */}
      <footer className="relative z-30 w-full bg-[#111411]/90 backdrop-blur-md border-t border-white/10 px-4 md:px-8 py-2.5 flex items-center justify-between text-xs font-mono text-[#A6B29A]">
        {/* Left: Previous Page Trigger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevPage}
            disabled={currentPage === 0 || isFlipping}
            className="px-3 py-1 rounded-sm border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 hover:text-[#FDFBF6] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft size={14} />
            <span className="hidden sm:inline">Previous Page</span>
          </button>
        </div>

        {/* Center: Interactive Page Scrubber Dots */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {pages.map((p, idx) => {
            const isCurrent = idx === currentPage;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goToPage(idx)}
                className={`transition-all cursor-pointer rounded-full ${
                  isCurrent
                    ? 'w-6 h-2 bg-[#B78A53]'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/50'
                }`}
                title={`Page 0${p.pageNumber}: ${p.label}`}
                aria-label={`Go to page 0${p.pageNumber}`}
              />
            );
          })}
        </div>

        {/* Right: Next Page Trigger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={nextPage}
            disabled={currentPage === totalPages - 1 || isFlipping}
            className="px-3 py-1 rounded-sm border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 hover:text-[#FDFBF6] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span className="hidden sm:inline">Next Page</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </footer>
    </div>
  );
};
