import React from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import { Briefcase, Calendar, Laptop, CheckCircle2, Building2 } from 'lucide-react';

export const InternshipSection: React.FC = () => {
  const { internship } = portfolioData;

  return (
    <div
      aria-label="Professional Internship Experience"
      className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 06</span>
          <span aria-hidden="true">/</span>
          <span>THE APPRENTICESHIP</span>
          <span aria-hidden="true">/</span>
          <span>INDUSTRY IMMERSION</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#FDFBF6] tracking-tight">
              Internship Experience
            </h2>
            <p className="text-sm font-sans text-[#A6B29A] mt-2 max-w-xl">
              Practical application of software development principles within an enterprise training environment.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#B78A53]">
              INFOSYS VIRTUAL INTERNSHIP · 2025
            </span>
          </div>
        </div>
      </div>

      {/* ── CONTRASTING CREAM INFORMATION CARD ON DARK CANVAS ── */}
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-[#FDFBF6] text-[#111411] rounded-sm p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-[#EAE1D1]">
          {/* Top Decorative Header Tape */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-10 w-24 h-6 bg-[#B78A53]/30 backdrop-blur-sm border border-[#B78A53]/40 transform rotate-[-2deg] pointer-events-none"
          />

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-[#EAE1D1] pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#173C32] uppercase tracking-wider mb-2">
                <Building2 size={14} className="text-[#B78A53]" />
                <span className="font-bold">{internship.organization}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#111411]">
                {internship.role}
              </h3>
            </div>

            {/* Unboxed Metadata Strip */}
            <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs font-mono text-[#173C32]">
              <div className="flex items-center gap-1.5 font-bold">
                <Calendar size={13} className="text-[#B78A53]" />
                <span>{internship.year}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#111411]/70">
                <Laptop size={13} className="text-[#B78A53]" />
                <span>Arrangement: {internship.arrangement}</span>
              </div>
            </div>
          </div>

          {/* Core Description */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-mono text-[#B78A53] uppercase tracking-widest mb-2">
                Engagement Scope &amp; Contribution
              </h4>
              <p className="text-base sm:text-lg text-[#111411] leading-relaxed font-sans">
                {internship.description}
              </p>
            </div>

            {/* Practical Takeaways */}
            <div className="pt-4 border-t border-[#EAE1D1]">
              <h4 className="text-xs font-mono text-[#B78A53] uppercase tracking-widest mb-3">
                Key Technical Takeaways
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#111411]/85">
                {internship.deliverables.map((item, dIdx) => (
                  <li
                    key={dIdx}
                    className="flex items-start gap-2 bg-[#EAE1D1]/40 p-3 rounded-sm border border-[#EAE1D1]"
                  >
                    <CheckCircle2 size={15} className="text-[#173C32] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Verified Badge / Footer */}
          <div className="mt-8 pt-6 border-t border-[#EAE1D1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#111411]/60">
            <div className="flex items-center gap-2">
              <Briefcase size={14} className="text-[#173C32]" />
              <span>Industry-Standard Full Stack Web Development Curriculum</span>
            </div>
            <span className="text-[#173C32] font-semibold">Status: Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
