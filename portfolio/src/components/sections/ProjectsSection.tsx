import React, { useState } from 'react';
import { portfolioData, ProjectItem } from '../../lib/portfolio-data';
import {
  ExternalLink,
  Code2,
  Maximize2,
  X,
  CheckCircle2,
  Star,
  Layers,
  ArrowRight,
  Info,
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'featured' | 'nlp' | 'systems'>('all');

  const filteredProjects = projects.filter((p) => {
    if (activeTab === 'featured') return p.featured;
    if (activeTab === 'nlp') return p.tags.includes('Natural Language Processing') || p.tags.includes('Machine Learning');
    if (activeTab === 'systems') return p.tags.includes('Java') || p.tags.includes('OOP');
    return true;
  });

  return (
    <div
      aria-label="Featured Software Projects"
      className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 04</span>
          <span aria-hidden="true">/</span>
          <span>THE FOLIO</span>
          <span aria-hidden="true">/</span>
          <span>CURATED SOFTWARE PROJECTS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#FDFBF6] tracking-tight">
              Featured Projects
            </h2>
            <p className="text-sm font-sans text-[#A6B29A] mt-2 max-w-xl">
              Systems designed to reduce manual overhead, classify sentiment signals, and personalize learning paths.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#173C32]/40 border border-white/10 rounded-sm">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#B78A53] text-[#111411] font-semibold'
                  : 'text-[#A6B29A] hover:text-[#FDFBF6]'
              }`}
            >
              All Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('featured')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'featured'
                  ? 'bg-[#B78A53] text-[#111411] font-semibold'
                  : 'text-[#A6B29A] hover:text-[#FDFBF6]'
              }`}
            >
              Featured Spotlight
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('nlp')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'nlp'
                  ? 'bg-[#B78A53] text-[#111411] font-semibold'
                  : 'text-[#A6B29A] hover:text-[#FDFBF6]'
              }`}
            >
              AI &amp; NLP
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('systems')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'systems'
                  ? 'bg-[#B78A53] text-[#111411] font-semibold'
                  : 'text-[#A6B29A] hover:text-[#FDFBF6]'
              }`}
            >
              Software Systems
            </button>
          </div>
        </div>
      </div>

      {/* ── PROJECTS LIST (EDITORIAL ASYMMETRIC CARDS) ── */}
      <div className="max-w-6xl mx-auto space-y-16">
        {filteredProjects.map((project, index) => {
          const isEven = index % 2 === 0;

          return (
            <article
              key={project.id}
              className={`relative bg-[#173C32]/25 border border-white/10 hover:border-[#B78A53]/50 rounded-sm overflow-hidden transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 ${
                project.featured ? 'ring-1 ring-[#B78A53]/30' : ''
              }`}
            >
              {/* Media Preview Column */}
              <div
                className={`lg:col-span-7 relative overflow-hidden rounded-sm group bg-[#111411] border border-white/10 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover filter contrast-[1.03] group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111411]/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                </div>

                {/* Quick inspect button */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#111411]/80 hover:bg-[#B78A53] hover:text-[#111411] text-[#F7F3E9] text-xs font-mono tracking-wider rounded-sm backdrop-blur-md border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 size={13} />
                  <span>Deep Dive</span>
                </button>
              </div>

              {/* Editorial Content Column */}
              <div
                className={`lg:col-span-5 flex flex-col justify-between ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  {/* Clean unboxed metadata kicker */}
                  <div className="flex items-center gap-2 text-xs font-mono text-[#B78A53] mb-2">
                    <span>PROJECT 0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    {project.featured && (
                      <>
                        <span className="flex items-center gap-1 text-[#EAE1D1]">
                          <Star size={12} className="text-[#B78A53] fill-[#B78A53]" />
                          Featured Initiative
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="text-[#A6B29A]">{project.tagline}</span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF6] tracking-tight mb-3">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#A6B29A] leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 mb-6">
                    <p className="text-[11px] font-mono text-[#EAE1D1] uppercase tracking-wider">
                      Key Capabilities:
                    </p>
                    <ul className="space-y-1.5">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-[#F7F3E9]/90">
                          <CheckCircle2 size={14} className="text-[#B78A53] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean unboxed tags */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A6B29A] font-mono border-t border-white/10 pt-4 mb-6">
                    <span className="text-[#B78A53]">Stack:</span>
                    {project.tags.map((t, idx) => (
                      <React.Fragment key={t}>
                        <span className="text-[#F7F3E9]">{t}</span>
                        {idx < project.tags.length - 1 && <span aria-hidden="true" className="text-white/20">/</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Actions Row */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 bg-[#F7F3E9] text-[#111411] hover:bg-[#B78A53] hover:text-[#111411] text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>View Architecture</span>
                    <ArrowRight size={14} />
                  </button>

                  {/* Demo Link Button */}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 border border-white/20 text-[#F7F3E9] hover:bg-white/10 text-xs font-mono rounded-sm transition-colors flex items-center gap-1.5"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span
                      title="Live demo deployment link will be attached once production hosting is configured"
                      className="px-3 py-2 border border-white/10 text-[#A6B29A]/50 text-xs font-mono rounded-sm flex items-center gap-1.5 cursor-not-allowed select-none"
                    >
                      <ExternalLink size={13} />
                      <span>Demo In Prep</span>
                    </span>
                  )}

                  {/* Code Link Button */}
                  {project.codeUrl ? (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 border border-white/20 text-[#F7F3E9] hover:bg-white/10 text-xs font-mono rounded-sm transition-colors flex items-center gap-1.5"
                    >
                      <Code2 size={13} />
                      <span>Source</span>
                    </a>
                  ) : (
                    <span
                      title="Source repository is currently in academic review; URL will be enabled when public"
                      className="px-3 py-2 border border-white/10 text-[#A6B29A]/50 text-xs font-mono rounded-sm flex items-center gap-1.5 cursor-not-allowed select-none"
                    >
                      <Code2 size={13} />
                      <span>Internal Repo</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ── EXPANDABLE PROJECT DETAILS MODAL ── */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-3xl bg-[#111411] border border-white/20 rounded-sm shadow-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-[#F7F3E9]">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project modal"
              className="absolute top-6 right-6 p-2 rounded text-[#A6B29A] hover:text-[#FDFBF6] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="border-b border-white/10 pb-4 mb-6 pr-8">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B78A53] uppercase mb-1">
                <span>PROJECT DOSSIER</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.tagline}</span>
              </div>
              <h3 id="modal-project-title" className="font-serif text-3xl font-bold text-[#FDFBF6]">
                {selectedProject.title}
              </h3>
            </div>

            {/* Modal Image */}
            <div className="aspect-[16/9] w-full rounded-sm overflow-hidden mb-6 border border-white/10 bg-black">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Deep Dive Content */}
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono text-[#B78A53] uppercase tracking-wider mb-2">
                  System Architecture &amp; Rationale
                </h4>
                <p className="text-sm text-[#EAE1D1] leading-relaxed">
                  {selectedProject.extendedOverview}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-[#B78A53] uppercase tracking-wider mb-2">
                  Comprehensive Feature Set
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.features.map((feat, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2 text-xs text-[#F7F3E9]/90 bg-[#173C32]/40 p-3 rounded-sm border border-white/5">
                      <CheckCircle2 size={14} className="text-[#B78A53] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Specification */}
              <div className="bg-[#173C32]/20 border border-white/10 p-4 rounded-sm">
                <h4 className="text-xs font-mono text-[#B78A53] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Layers size={14} />
                  <span>Technology Stack</span>
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#F7F3E9]">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Note on links */}
              <div className="flex items-center gap-2 text-xs text-[#A6B29A] font-mono border-t border-white/10 pt-4">
                <Info size={14} className="text-[#B78A53]" />
                <span>Repository and live deployment paths can be centrally configured in portfolio-data.ts.</span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 bg-[#B78A53] hover:bg-[#d4a366] text-[#111411] text-xs font-semibold tracking-wider uppercase rounded-sm cursor-pointer transition-colors"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
