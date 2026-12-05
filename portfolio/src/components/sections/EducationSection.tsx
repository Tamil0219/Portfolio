import React from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import { Building2, Award, BookOpen, Check, FileText } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { education } = portfolioData;
  const college = education[0];
  const higherSec = education[1];
  const secondary = education[2];

  return (
    <div
      aria-label="Academic Records & Institutional Transcripts"
      className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 05</span>
          <span aria-hidden="true">/</span>
          <span>THE TRANSCRIPTS</span>
          <span aria-hidden="true">/</span>
          <span>ACADEMIC DOSSIER &amp; REGISTRY</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#111411]/15 pb-6">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#111411] tracking-tight">
              Academic Dossier
            </h2>
            <p className="text-sm font-sans text-[#111411]/70 mt-2 max-w-xl">
              Official institutional transcripts, verified board records, and computer engineering curriculum progression.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase px-3 py-1.5 bg-[#EAE1D1] border border-[#B78A53]/40 text-[#173C32] font-semibold">
              Registry № 2023-IT-75
            </span>
          </div>
        </div>
      </div>

      {/* ── ARCHIVAL SPREAD: COLLEGE TRANSCRIPT (LEFT) + SCHOOLING LEDGERS (RIGHT) ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ── LEFT: UNDERGRADUATE INSTITUTIONAL TRANSCRIPT (col-span-7) ── */}
        <div className="lg:col-span-7 relative bg-[#FDFBF6] border-2 border-[#EAE1D1] p-6 sm:p-10 rounded-sm shadow-[0_12px_36px_rgba(17,20,17,0.06)] overflow-hidden">
          {/* Brass Binder Clip Accent at top */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-12 w-16 h-6 bg-[#B78A53] rounded-sm shadow-md border border-[#854D0E] flex items-center justify-center pointer-events-none"
          >
            <div className="w-10 h-1 bg-[#FDFBF6]/80 rounded-full" />
          </div>

          {/* Dossier Header */}
          <div className="border-b-2 border-[#111411]/10 pb-6 mb-8 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#173C32] uppercase mb-2">
              <span className="font-bold flex items-center gap-1.5">
                <Building2 size={15} className="text-[#B78A53]" />
                Primary Engineering Record
              </span>
              <span className="text-[#B78A53] font-semibold">2023 — 2027 In Progress</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#111411] tracking-tight">
              {college.institution}
            </h3>

            <p className="font-mono text-xs text-[#111411]/70 mt-1 uppercase">
              {college.location} · Affiliated to {college.boardOrUniversity}
            </p>
          </div>

          {/* Major & Degree Designation */}
          <div className="bg-[#EAE1D1]/40 border border-[#EAE1D1] p-5 rounded-sm mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#B78A53] block">
                Degree Program
              </span>
              <p className="font-serif text-xl sm:text-2xl font-bold text-[#111411]">
                {college.degree}
              </p>
              <p className="text-xs text-[#173C32] font-mono mt-0.5">
                Anna University Curriculum Framework
              </p>
            </div>

            {/* Authentic Tabular Score Stamp */}
            <div className="sm:text-right border-t sm:border-t-0 sm:border-l border-[#B78A53]/30 pt-3 sm:pt-0 sm:pl-6 shrink-0">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#111411]/60 block">
                Cumulative Performance
              </span>
              <p className="font-mono text-3xl font-bold text-[#173C32] tracking-tight">
                {college.grade}
              </p>
              <span className="text-[10px] font-mono text-[#B78A53] uppercase font-semibold">
                Scale: 10.0 Point
              </span>
            </div>
          </div>

          {/* Academic Registry Table */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-mono text-[#173C32] uppercase tracking-wider border-b border-[#111411]/10 pb-2 mb-3">
              <span className="font-bold flex items-center gap-1.5">
                <BookOpen size={14} className="text-[#B78A53]" />
                Core Engineering Modules
              </span>
              <span>Registry Status</span>
            </div>

            <div className="divide-y divide-[#EAE1D1] text-xs font-mono">
              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#111411]">Data Structures &amp; Algorithms</p>
                  <p className="text-[11px] text-[#111411]/60 font-sans">Computational Complexity &amp; Algorithmic Problem Solving</p>
                </div>
                <span className="text-[#173C32] font-bold">Completed</span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#111411]">Database Management Systems (DBMS)</p>
                  <p className="text-[11px] text-[#111411]/60 font-sans">Relational Architecture, SQL &amp; Normalization</p>
                </div>
                <span className="text-[#173C32] font-bold">Completed</span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#111411]">Object-Oriented Programming (Java / C++)</p>
                  <p className="text-[11px] text-[#111411]/60 font-sans">Polymorphism, Inheritance &amp; Design Paradigms</p>
                </div>
                <span className="text-[#173C32] font-bold">Completed</span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#111411]">Web Technologies &amp; Full Stack Architecture</p>
                  <p className="text-[11px] text-[#111411]/60 font-sans">Client-Server Communication &amp; Distributed Platforms</p>
                </div>
                <span className="text-[#173C32] font-bold">Completed</span>
              </div>
            </div>
          </div>

          {/* Official Verification Rubber Stamp */}
          <div className="pt-6 border-t-2 border-[#111411]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="rubber-stamp px-4 py-2 text-xs font-mono border-2 border-dashed border-[#173C32] text-[#173C32] font-bold">
              ★ OFFICIAL TRANSCRIPT ENROLLMENT · ANNA UNIV AFFILIATED ★
            </div>

            <p className="font-hand text-lg text-[#173C32]">
              "Rigorous study in IT systems."
            </p>
          </div>
        </div>

        {/* ── RIGHT: FOUNDATIONAL SCHOOLING ARCHIVAL LEDGERS (col-span-5) ── */}
        <div className="lg:col-span-5 space-y-6">
          {/* LEDGER 01: HIGHER SECONDARY (CLASS XII) */}
          <div className="relative bg-[#FDFBF6] border-2 border-[#EAE1D1] p-6 sm:p-7 rounded-sm shadow-sm hover:border-[#B78A53]/50 transition-colors">
            <div className="flex items-center justify-between border-b border-[#EAE1D1] pb-3 mb-4">
              <span className="text-[11px] font-mono text-[#B78A53] uppercase font-bold tracking-wider">
                Higher Secondary Certificate (HSC)
              </span>
              <span className="font-mono text-xs font-bold text-[#173C32]">
                Year: {higherSec.period}
              </span>
            </div>

            <h4 className="font-serif text-2xl font-bold text-[#111411] mb-1">
              {higherSec.institution}
            </h4>

            <p className="text-xs font-mono text-[#111411]/60 mb-4">
              {higherSec.location} · {higherSec.boardOrUniversity}
            </p>

            {/* Score Strip */}
            <div className="bg-[#EAE1D1]/30 p-3 rounded-sm border border-[#EAE1D1] flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#111411]/70">
                Tamil Nadu State Board:
              </span>
              <span className="font-mono text-2xl font-bold text-[#173C32]">
                {higherSec.grade}
              </span>
            </div>

            <div className="text-xs font-sans text-[#111411]/80 space-y-1">
              <p className="font-mono text-[10px] text-[#B78A53] uppercase font-semibold">
                Major Study Stream:
              </p>
              <p>Mathematics, Physics, Chemistry &amp; Computer Science</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EAE1D1] flex items-center gap-2 text-[11px] font-mono text-[#173C32]">
              <Check size={14} className="text-[#B78A53]" />
              <span>Certified Higher Secondary Completion</span>
            </div>
          </div>

          {/* LEDGER 02: SECONDARY SCHOOL (CLASS X) */}
          <div className="relative bg-[#FDFBF6] border-2 border-[#EAE1D1] p-6 sm:p-7 rounded-sm shadow-sm hover:border-[#B78A53]/50 transition-colors">
            <div className="flex items-center justify-between border-b border-[#EAE1D1] pb-3 mb-4">
              <span className="text-[11px] font-mono text-[#B78A53] uppercase font-bold tracking-wider">
                Secondary School Leaving Certificate (SSLC)
              </span>
              <span className="font-mono text-xs font-bold text-[#173C32]">
                Year: {secondary.period}
              </span>
            </div>

            <h4 className="font-serif text-2xl font-bold text-[#111411] mb-1">
              {secondary.institution}
            </h4>

            <p className="text-xs font-mono text-[#111411]/60 mb-4">
              {secondary.location} · {secondary.boardOrUniversity}
            </p>

            {/* Score Strip with Distinction */}
            <div className="bg-[#EAE1D1]/30 p-3 rounded-sm border border-[#EAE1D1] flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#111411]/70">
                Board Distinction:
              </span>
              <div className="text-right">
                <span className="font-mono text-xl font-bold text-[#173C32] block">
                  {secondary.grade}
                </span>
                <span className="text-[9px] font-mono text-[#B78A53] uppercase font-bold">
                  All-Pass Distinction
                </span>
              </div>
            </div>

            <div className="text-xs font-sans text-[#111411]/80 space-y-1">
              <p className="font-mono text-[10px] text-[#B78A53] uppercase font-semibold">
                Standard:
              </p>
              <p>Distinction record across all state curriculum subjects.</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EAE1D1] flex items-center gap-2 text-[11px] font-mono text-[#173C32]">
              <Award size={14} className="text-[#B78A53]" />
              <span>Distinction Standard Attestation</span>
            </div>
          </div>

          {/* Archival Notes Footer */}
          <div className="p-4 bg-[#173C32] text-[#F7F3E9] rounded-sm flex items-center gap-3">
            <FileText size={18} className="text-[#B78A53] shrink-0" />
            <p className="text-xs font-mono leading-relaxed">
              Official institutional transcripts and certificates verified under Anna University and Government of Tamil Nadu Boards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
