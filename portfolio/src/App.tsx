import React, { useState } from 'react';
import { ReadingProgressBar } from './components/ui/ReadingProgressBar';
import { EditorialNav } from './components/navigation/EditorialNav';
import { ScrollDriven3DMagazine } from './components/magazine/ScrollDriven3DMagazine';
import { soundManager } from './lib/audio-fx';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setEnabled(next);
  };

  const handleGlobalClick = () => {
    if (soundEnabled) {
      soundManager.playTactileClick();
    }
  };

  return (
    <div
      onClick={handleGlobalClick}
      className="relative min-h-screen w-full bg-[#0d0f0d] text-[#F7F3E9] selection:bg-[#B78A53] selection:text-[#111411]"
    >
      {/* ── TOP READING PROGRESS BAR ── */}
      <ReadingProgressBar />

      {/* ── PERSISTENT LEFT EDITORIAL RAIL & MOBILE HEADER ── */}
      <EditorialNav
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        activeSection={activeSection}
      />

      {/* ── MAIN SCROLL-DRIVEN 3D MAGAZINE CANVAS ── */}
      <main className="w-full lg:pl-20 transition-all duration-300">
        <ScrollDriven3DMagazine
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          activeSection={activeSection}
          onActiveSectionChange={setActiveSection}
        />
      </main>
    </div>
  );
}
