import React, { useState, useEffect } from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import { Menu, X, ArrowUp, Volume2, VolumeX, Mail } from 'lucide-react';

interface EditorialNavProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeSection?: string;
}

export const EditorialNav: React.FC<EditorialNavProps> = ({
  soundEnabled,
  onToggleSound,
  activeSection: propActiveSection,
}) => {
  const [internalActiveSection, setInternalActiveSection] = useState<string>('hero');
  const activeSection = propActiveSection || internalActiveSection;
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sectionIds = portfolioData.navigation.map((n) => n.href.replace('#', ''));
      const scrollPos = window.scrollY + 250;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setInternalActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const sectionIds = portfolioData.navigation.map((n) => n.href.replace('#', ''));
    const pageIndex = sectionIds.indexOf(id);

    if (pageIndex !== -1) {
      const scrollDistancePerPage = window.innerHeight * 1.3;
      const targetY = pageIndex * scrollDistancePerPage;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      setInternalActiveSection(id);
      setMobileMenuOpen(false);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setInternalActiveSection(id);
        setMobileMenuOpen(false);
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ── DESKTOP PERSISTENT SLIM LEFT RAIL ── */}
      <aside
        aria-label="Editorial Progress Rail"
        className="hidden lg:flex fixed left-0 top-0 bottom-0 w-20 z-40 flex-col justify-between items-center py-8 border-r border-white/10 bg-[#111411]/80 backdrop-blur-md transition-all select-none"
      >
        {/* Top Monogram */}
        <div className="flex flex-col items-center gap-1">
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="group flex flex-col items-center"
            title="Tamilselvan K — Back to top"
          >
            <span className="font-serif text-lg font-bold text-[#F7F3E9] tracking-wider group-hover:text-[#B78A53] transition-colors">
              TK
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#A6B29A] font-medium">
              FOLIO
            </span>
          </a>
        </div>

        {/* Vertical Section Indicator Rail */}
        <nav className="flex flex-col items-center gap-3">
          {portfolioData.navigation.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="group relative flex items-center justify-center p-1.5 focus:outline-none"
                title={`${item.number}. ${item.label}`}
              >
                {/* Floating tooltip */}
                <span className="pointer-events-none absolute left-14 px-2.5 py-1 text-xs font-medium tracking-wide text-[#F7F3E9] bg-[#173C32] rounded shadow-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap z-50">
                  <span className="text-[#B78A53] font-mono mr-1.5">{item.number}</span>
                  {item.label}
                </span>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[10px] transition-colors duration-150 ${
                      isActive
                        ? 'text-[#B78A53] font-bold'
                        : 'text-[#A6B29A]/60 group-hover:text-[#F7F3E9]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <div
                    className={`h-[1px] transition-all duration-200 ${
                      isActive
                        ? 'w-4 bg-[#B78A53]'
                        : 'w-1.5 bg-white/20 group-hover:w-3 group-hover:bg-[#F7F3E9]'
                    }`}
                  />
                </div>
              </a>
            );
          })}
        </nav>

        {/* Bottom Ambient Audio & Quick Action */}
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onToggleSound}
            className="p-2 rounded text-[#A6B29A] hover:text-[#B78A53] hover:bg-white/5 transition-colors"
            title={soundEnabled ? 'Ambient sound on' : 'Ambient sound muted'}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="p-2 rounded text-[#A6B29A] hover:text-[#B78A53] hover:bg-white/5 transition-colors"
            title="Let's Connect"
            aria-label="Scroll to contact section"
          >
            <Mail size={16} />
          </a>
        </div>
      </aside>

      {/* ── MOBILE TOP NAVIGATION (Follows Top Bar Contract) ── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#111411]/95 backdrop-blur-md border-b border-white/10 px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="font-serif text-lg font-bold text-[#F7F3E9] tracking-tight whitespace-nowrap shrink-0 hover:text-[#B78A53] transition-colors"
          >
            TAMILSELVAN K
          </a>

          {/* Zone 2: Navigation Drawer Trigger & Audio */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="p-2 rounded text-[#A6B29A] hover:text-[#B78A53] transition-colors"
              aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F7F3E9] hover:text-[#B78A53] focus:outline-none transition-colors"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Zone 3: Primary CTA */}
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#111411] bg-[#B78A53] hover:bg-[#d4a366] rounded transition-colors whitespace-nowrap shrink-0"
          >
            Connect
          </a>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="pt-4 pb-6 mt-2 border-t border-white/10 flex flex-col gap-2 max-h-[75vh] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150"
          >
            {portfolioData.navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`flex items-center justify-between py-2 px-3 rounded text-sm transition-colors ${
                    isActive
                      ? 'bg-[#173C32] text-[#F7F3E9] font-semibold'
                      : 'text-[#A6B29A] hover:text-[#F7F3E9] hover:bg-white/5'
                  }`}
                >
                  <span className="font-serif tracking-wide">{item.label}</span>
                  <span className="font-mono text-xs text-[#B78A53]">{item.number}</span>
                </a>
              );
            })}

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between px-3 text-xs text-[#A6B29A]">
              <span>Karur, Tamil Nadu</span>
              <span>B.Tech IT</span>
            </div>
          </nav>
        )}
      </header>

      {/* ── SCROLL TO TOP FLOATING BUTTON ── */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#173C32] text-[#F7F3E9] hover:bg-[#B78A53] hover:text-[#111411] border border-white/15 shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B78A53]"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
};
