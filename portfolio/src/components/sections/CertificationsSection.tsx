import React, { useState } from 'react';
import { portfolioData, CertificationItem } from '../../lib/portfolio-data';
import { ExternalLink, X, Award, CheckCircle2, ShieldCheck, ZoomIn } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const { certifications } = portfolioData;
  const [inspectedCert, setInspectedCert] = useState<CertificationItem | null>(null);

  return (
    <div
      aria-label="Professional Certifications & Attestations"
      className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 07</span>
          <span aria-hidden="true">/</span>
          <span>THE CREDENTIALS</span>
          <span aria-hidden="true">/</span>
          <span>OFFICIAL DIPLOMAS &amp; ATTESTATIONS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#111411]/15 pb-6">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#111411] tracking-tight">
              Official Certificates
            </h2>
            <p className="text-sm font-sans text-[#111411]/70 mt-2 max-w-xl">
              Authentic credential diplomas earned through rigorous proctored examinations, enterprise curricula, and verified technical mastery.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-hand text-xl text-[#173C32]">
              Verified Academic &amp; Industry Standards
            </span>
          </div>
        </div>
      </div>

      {/* ── AUTHENTIC CERTIFICATE GALLERY GRID ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {certifications.map((cert, index) => {
          const isElite = cert.badge?.toLowerCase().includes('elite');
          const isInfosys = cert.issuer.includes('Infosys');

          return (
            <div
              key={cert.id}
              onClick={() => setInspectedCert(cert)}
              className="group relative cursor-pointer transform hover:-translate-y-2 hover:rotate-[-0.5deg] transition-all duration-300"
            >
              {/* Wooden / Bronze Desk Shadow Framing */}
              <div className="relative p-3 bg-[#EAE1D1] rounded-sm shadow-[0_16px_36px_rgba(17,20,17,0.14)] border border-[#B78A53]/40">
                {/* ── THE PHYSICAL PARCHMENT CERTIFICATE ── */}
                <div className="certificate-frame certificate-inner-border p-6 md:p-7 relative overflow-hidden flex flex-col justify-between min-h-[460px]">
                  {/* Subtle Ornamental Corner Knot Accents */}
                  <div className="absolute top-2 left-2 text-[#B78A53] font-serif text-xs select-none">
                    ❦
                  </div>
                  <div className="absolute top-2 right-2 text-[#B78A53] font-serif text-xs select-none">
                    ❦
                  </div>
                  <div className="absolute bottom-2 left-2 text-[#B78A53] font-serif text-xs select-none">
                    ❦
                  </div>
                  <div className="absolute bottom-2 right-2 text-[#B78A53] font-serif text-xs select-none">
                    ❦
                  </div>

                  {/* Top Certificate Header & Arch */}
                  <div className="text-center pt-2">
                    <div className="flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-[#173C32] font-bold">
                      <span>{cert.issuer}</span>
                    </div>

                    <div className="w-16 h-[1px] bg-[#B78A53] mx-auto my-2" />

                    <h3 className="font-serif text-lg tracking-widest uppercase font-bold text-[#111411]">
                      {isElite ? 'Certificate of Elite Distinction' : 'Certificate of Accomplishment'}
                    </h3>

                    <p className="font-serif italic text-[11px] text-[#111411]/70 mt-1">
                      This is to attest that
                    </p>

                    {/* Student Name in Calligraphic Serif */}
                    <div className="my-2 border-b border-[#B78A53]/50 pb-1 inline-block px-4">
                      <p className="font-serif text-2xl font-bold italic tracking-wide text-[#173C32]">
                        Tamilselvan K
                      </p>
                    </div>

                    <p className="font-serif text-[11px] text-[#111411]/80 max-w-[280px] mx-auto leading-tight mt-1">
                      has successfully fulfilled all curriculum requirements and demonstrated verifiable proficiency in
                    </p>

                    {/* Certification Title */}
                    <p className="font-serif text-lg font-bold text-[#111411] tracking-tight mt-2 text-balance">
                      {cert.title}
                    </p>
                  </div>

                  {/* Middle Badge / Syllabus Extract */}
                  <div className="my-4 py-2 px-3 bg-[#EAE1D1]/30 border-y border-[#B78A53]/30 text-center">
                    <p className="text-[10px] font-mono text-[#173C32] font-semibold uppercase tracking-wider">
                      Specialized Competencies
                    </p>
                    <p className="text-[11px] font-sans text-[#111411]/80 line-clamp-2 mt-0.5">
                      {cert.topics.join(' · ')}
                    </p>
                  </div>

                  {/* ── BOTTOM SEAL & SIGNATURES ── */}
                  <div className="pt-2 border-t border-[#B78A53]/40 flex items-end justify-between relative">
                    {/* Left Signature */}
                    <div className="text-left w-24">
                      <svg className="h-6 w-20 text-[#173C32]" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 20 Q 20 5, 40 18 T 75 10 T 95 22" strokeLinecap="round" />
                      </svg>
                      <div className="h-[1px] w-full bg-[#111411]/40 mb-1" />
                      <p className="font-mono text-[8px] text-[#111411]/60 uppercase tracking-tighter">
                        Academic Chair
                      </p>
                    </div>

                    {/* Center Embossed Gold Foil Seal with Silk Ribbon */}
                    <div className="relative -mb-1 flex flex-col items-center">
                      {/* Ribbon Tails */}
                      <div className="absolute top-5 flex gap-1 z-0 pointer-events-none">
                        <div
                          className="w-3.5 h-7 shadow-xs transform -rotate-12"
                          style={{
                            backgroundColor: isElite ? '#991B1B' : isInfosys ? '#1E3A8A' : '#D97706',
                            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 80%, 0% 100%)',
                          }}
                        />
                        <div
                          className="w-3.5 h-7 shadow-xs transform rotate-12"
                          style={{
                            backgroundColor: isElite ? '#991B1B' : isInfosys ? '#1E3A8A' : '#D97706',
                            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 80%, 0% 100%)',
                          }}
                        />
                      </div>

                      {/* Gold Medallion */}
                      <div
                        className="relative z-10 w-14 h-14 rounded-full flex flex-col items-center justify-center text-center shadow-md border-2 border-[#D4A366]"
                        style={{
                          background: 'radial-gradient(circle, #FDE68A 0%, #D4A366 70%, #92400E 100%)',
                        }}
                      >
                        <Award size={16} className="text-[#78350F] mb-0.5" />
                        <span className="font-mono text-[8px] font-bold text-[#78350F] uppercase tracking-tighter leading-none">
                          {isElite ? 'ELITE' : 'VERIFIED'}
                        </span>
                        <span className="text-[6px] font-mono text-[#78350F] tracking-tighter">
                          OFFICIAL
                        </span>
                      </div>
                    </div>

                    {/* Right Signature */}
                    <div className="text-right w-24">
                      <svg className="h-6 w-20 ml-auto text-[#173C32]" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M10 22 C 30 10, 50 25, 70 8 S 90 20, 95 15" strokeLinecap="round" />
                      </svg>
                      <div className="h-[1px] w-full bg-[#111411]/40 mb-1" />
                      <p className="font-mono text-[8px] text-[#111411]/60 uppercase tracking-tighter">
                        Executive Director
                      </p>
                    </div>
                  </div>

                  {/* Hover Inspect Overlay Ribbon */}
                  <div className="absolute inset-0 bg-[#173C32]/0 group-hover:bg-[#173C32]/10 transition-colors flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#111411]/90 text-[#F7F3E9] text-[11px] font-mono px-3 py-1.5 rounded-sm shadow-lg flex items-center gap-1.5">
                      <ZoomIn size={13} />
                      <span>Examine Diploma</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="mt-3 flex items-center justify-between text-xs font-mono text-[#111411]/70 px-1">
                <span className="text-[#173C32] font-bold">
                  № 0{index + 1} · {cert.issuer}
                </span>
                <span className="text-[#B78A53] underline flex items-center gap-1">
                  <span>View Attestation</span>
                  <span>↗</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── HIGH-RESOLUTION CERTIFICATE INSPECTOR MODAL ── */}
      {inspectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl bg-[#EAE1D1] p-4 sm:p-6 rounded-sm shadow-2xl border border-[#B78A53]">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setInspectedCert(null)}
              className="absolute top-2 right-2 p-2 bg-[#111411] text-[#F7F3E9] hover:bg-[#B78A53] hover:text-[#111411] rounded-full transition-colors cursor-pointer z-30 shadow-md"
              aria-label="Close certificate inspector"
            >
              <X size={18} />
            </button>

            {/* Framed Certificate View */}
            <div className="certificate-frame certificate-inner-border p-8 sm:p-12 relative text-center">
              <div className="text-xs font-mono tracking-[0.3em] uppercase text-[#173C32] font-bold mb-2">
                {inspectedCert.issuer}
              </div>

              <div className="w-24 h-[1px] bg-[#B78A53] mx-auto mb-4" />

              <h3 className="font-serif text-2xl sm:text-3xl uppercase font-bold text-[#111411] tracking-wide mb-2">
                Certificate of Academic Excellence
              </h3>

              <p className="font-serif italic text-sm text-[#111411]/75 mb-3">
                This document solemnly certifies that
              </p>

              <div className="inline-block border-b-2 border-[#B78A53] px-8 pb-1 mb-4">
                <h4 className="font-serif text-3xl sm:text-4xl font-bold italic text-[#173C32]">
                  Tamilselvan K
                </h4>
              </div>

              <p className="font-serif text-sm text-[#111411]/85 max-w-lg mx-auto leading-relaxed mb-4">
                has met all standards, demonstrated distinguished academic proficiency, and successfully completed the course requirements for
              </p>

              <div className="bg-[#EAE1D1]/50 border border-[#B78A53]/40 p-4 rounded-sm my-4 max-w-md mx-auto">
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#111411]">
                  {inspectedCert.title}
                </p>
                {inspectedCert.badge && (
                  <p className="font-mono text-xs font-bold text-[#B78A53] uppercase mt-1">
                    Classification: {inspectedCert.badge}
                  </p>
                )}
              </div>

              <p className="text-xs font-sans text-[#111411]/70 max-w-md mx-auto mb-6">
                {inspectedCert.note}
              </p>

              {/* Syllabi tags */}
              <div className="mb-8 max-w-lg mx-auto text-left bg-white/40 p-4 rounded-sm border border-[#EAE1D1]">
                <p className="font-mono text-xs text-[#173C32] font-bold uppercase mb-2">
                  Mastered Syllabus Competencies:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#111411]">
                  {inspectedCert.topics.map((t) => (
                    <div key={t} className="flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-[#173C32]" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Seal & Signatures in Modal */}
              <div className="pt-6 border-t border-[#B78A53]/50 flex items-center justify-between">
                <div className="text-left">
                  <div className="h-[1px] w-28 bg-[#111411]/40 mb-1" />
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#111411]/70">
                    Coordinator / Department
                  </p>
                </div>

                {/* Seal */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-16 h-16 rounded-full flex flex-col items-center justify-center text-center shadow-lg border-2 border-[#D4A366]"
                    style={{
                      background: 'radial-gradient(circle, #FDE68A 0%, #D4A366 70%, #92400E 100%)',
                    }}
                  >
                    <ShieldCheck size={18} className="text-[#78350F]" />
                    <span className="font-mono text-[9px] font-bold text-[#78350F] uppercase">
                      VERIFIED
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="h-[1px] w-28 bg-[#111411]/40 mb-1 ml-auto" />
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#111411]/70">
                    Director of Certification
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-4 flex items-center justify-between text-xs font-mono px-2">
              <span className="text-[#111411]/60">
                Official Credential Record of Tamilselvan K
              </span>

              {inspectedCert.certificateUrl ? (
                <a
                  href={inspectedCert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#173C32] text-[#F7F3E9] hover:bg-[#111411] rounded-sm transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink size={13} />
                  <span>External Credential Link</span>
                </a>
              ) : (
                <span className="text-[#173C32] font-semibold">
                  Official Verification on File
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
