import React, { useState } from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import {
  Code2,
  Globe,
  Database,
  Cpu,
  GitBranch,
  Languages,
  Terminal,
  Server,
  Layers,
  CheckCircle2,
} from 'lucide-react';

type SkillCategory = 'all' | 'programming' | 'web' | 'database' | 'core' | 'devops';

export const ArsenalSection: React.FC = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const filterTabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'programming', label: 'Programming' },
    { id: 'web', label: 'Web Technologies' },
    { id: 'database', label: 'Database & Core' },
    { id: 'devops', label: 'DevOps & Tooling' },
  ] as const;

  const showProgramming = activeCategory === 'all' || activeCategory === 'programming';
  const showWeb = activeCategory === 'all' || activeCategory === 'web';
  const showDbCore = activeCategory === 'all' || activeCategory === 'database';
  const showDevops = activeCategory === 'all' || activeCategory === 'devops';

  return (
    <div
      aria-label="Technical Arsenal"
      className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 03</span>
          <span aria-hidden="true">/</span>
          <span>THE ARSENAL</span>
          <span aria-hidden="true">/</span>
          <span>COMPETENCIES &amp; STACK</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#FDFBF6] tracking-tight">
              Technical Arsenal
            </h2>
            <p className="text-sm font-sans text-[#A6B29A] mt-2 max-w-xl">
              Grounded in object-oriented fundamentals, algorithmic rigor, and contemporary full-stack web architectures.
            </p>
          </div>

          {/* Interactive filter segmented buttons (Complies with Zero-Pill rule: functional filter controls) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#173C32]/50 border border-white/10 rounded-sm">
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id as SkillCategory)}
                  className={`px-3 py-1.5 text-xs font-medium tracking-wide rounded-sm transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#B78A53] text-[#111411] font-semibold shadow-sm'
                      : 'text-[#A6B29A] hover:text-[#FDFBF6] hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── ARSENAL SHOWCASE GRIDS ── */}
      <div className="max-w-6xl mx-auto space-y-12">
        {/* GROUP 1: PROGRAMMING LANGUAGES */}
        {showProgramming && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#B78A53]">
                <Code2 size={16} />
                <span>Programming Languages</span>
              </div>
              <span className="text-xs text-[#A6B29A] font-mono">03 Core Languages</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {skills.programming.map((item) => (
                <div
                  key={item.name}
                  className="group bg-[#173C32]/30 hover:bg-[#173C32]/60 border border-white/10 hover:border-[#B78A53]/50 p-5 rounded-sm transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-2xl font-bold text-[#FDFBF6] group-hover:text-[#B78A53] transition-colors">
                      {item.name}
                    </h3>
                    <Terminal size={18} className="text-[#A6B29A] group-hover:text-[#B78A53] transition-colors" />
                  </div>
                  <p className="text-xs text-[#A6B29A] leading-relaxed">
                    {item.role}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-[11px] font-mono text-[#EAE1D1]/70">
                    <CheckCircle2 size={12} className="text-[#B78A53]" />
                    <span>Applied in Coursework &amp; Projects</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GROUP 2: WEB TECHNOLOGIES */}
        {showWeb && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#B78A53]">
                <Globe size={16} />
                <span>Web Technologies</span>
              </div>
              <span className="text-xs text-[#A6B29A] font-mono">Frontend Foundations</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {skills.webTechnologies.map((item) => (
                <div
                  key={item.name}
                  className="group bg-[#173C32]/30 hover:bg-[#173C32]/60 border border-white/10 hover:border-[#B78A53]/50 p-5 rounded-sm transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-2xl font-bold text-[#FDFBF6] group-hover:text-[#B78A53] transition-colors">
                      {item.name}
                    </h3>
                    <Layers size={18} className="text-[#A6B29A] group-hover:text-[#B78A53] transition-colors" />
                  </div>
                  <p className="text-xs text-[#A6B29A] leading-relaxed">
                    {item.role}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-[11px] font-mono text-[#EAE1D1]/70">
                    <CheckCircle2 size={12} className="text-[#B78A53]" />
                    <span>Tested in Infosys Internship</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GROUP 3: DATABASE & CORE COMPUTER SCIENCE SUBJECTS */}
        {showDbCore && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#B78A53]">
                <Database size={16} />
                <span>Database &amp; Core Subjects</span>
              </div>
              <span className="text-xs text-[#A6B29A] font-mono">Architectural Pillars</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Database */}
              {skills.database.map((item) => (
                <div
                  key={item.name}
                  className="group bg-[#173C32]/30 hover:bg-[#173C32]/60 border border-white/10 hover:border-[#B78A53]/50 p-5 rounded-sm transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-2xl font-bold text-[#FDFBF6] group-hover:text-[#B78A53] transition-colors">
                      {item.name}
                    </h3>
                    <Database size={18} className="text-[#A6B29A] group-hover:text-[#B78A53] transition-colors" />
                  </div>
                  <p className="text-xs text-[#A6B29A] leading-relaxed">
                    {item.role}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-[#EAE1D1]/70">
                    Category: NoSQL Document Store
                  </div>
                </div>
              ))}

              {/* Core Subjects */}
              {skills.coreSubjects.map((item) => (
                <div
                  key={item.name}
                  className="group bg-[#173C32]/30 hover:bg-[#173C32]/60 border border-white/10 hover:border-[#B78A53]/50 p-5 rounded-sm transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-xl font-bold text-[#FDFBF6] group-hover:text-[#B78A53] transition-colors">
                      {item.name}
                    </h3>
                    <Cpu size={18} className="text-[#A6B29A] group-hover:text-[#B78A53] transition-colors" />
                  </div>
                  <p className="text-xs text-[#A6B29A] leading-relaxed">
                    {item.role}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-[#EAE1D1]/70">
                    Anna University Curriculum
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GROUP 4: DEVOPS & DEPLOYMENT */}
        {showDevops && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#B78A53]">
                <GitBranch size={16} />
                <span>DevOps &amp; Cloud Deployment</span>
              </div>
              <span className="text-xs text-[#A6B29A] font-mono">Modern Delivery Pipeline</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {skills.devOpsAndDeployment.map((item) => (
                <div
                  key={item.name}
                  className="group bg-[#173C32]/30 hover:bg-[#173C32]/60 border border-white/10 hover:border-[#B78A53]/50 p-5 rounded-sm transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-xl font-bold text-[#FDFBF6] group-hover:text-[#B78A53] transition-colors">
                      {item.name}
                    </h3>
                    <Server size={18} className="text-[#A6B29A] group-hover:text-[#B78A53] transition-colors" />
                  </div>
                  <p className="text-xs text-[#A6B29A] leading-relaxed">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GROUP 5: SPOKEN LANGUAGES STRIP */}
        <div className="bg-[#173C32]/20 border border-white/10 rounded-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Languages size={20} className="text-[#B78A53]" />
            <div>
              <p className="font-serif text-lg text-[#FDFBF6] font-bold">Linguistic Communication</p>
              <p className="text-xs text-[#A6B29A]">Effective collaboration across multidisciplinary engineering teams.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs font-mono text-[#EAE1D1]">
            <div>
              <span className="text-[#B78A53]">English</span> · Professional Working
            </div>
            <div>
              <span className="text-[#B78A53]">Tamil</span> · Native
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
