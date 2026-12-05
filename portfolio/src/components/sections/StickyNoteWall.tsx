import React, { useState, useEffect } from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import {
  StickyNote,
  NoteColor,
  COLOR_CONFIG,
  getStickyNotes,
  submitStickyNote,
  toggleLikeNote,
  resetToDemoNotes,
} from '../../lib/sticky-notes-storage';
import {
  Plus,
  Heart,
  X,
  RotateCcw,
  Sparkles,
  Maximize2,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Tag,
} from 'lucide-react';

export const StickyNoteWall: React.FC = () => {
  const { images } = portfolioData;

  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [selectedColorFilter, setSelectedColorFilter] = useState<NoteColor | 'all'>('all');
  const [composerOpen, setComposerOpen] = useState(false);
  const [zoomedNote, setZoomedNote] = useState<StickyNote | null>(null);

  // Form state
  const [message, setMessage] = useState('');
  const [author, setAuthor] = useState('');
  const [selectedColor, setSelectedColor] = useState<NoteColor>('yellow');
  const [honeypot, setHoneypot] = useState(''); // Anti-bot honeypot
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setNotes(getStickyNotes());
  }, []);

  const handleOpenComposer = () => {
    setFormError(null);
    setFormSuccess(null);
    setMessage('');
    setAuthor('');
    setSelectedColor('yellow');
    setHoneypot('');
    setComposerOpen(true);
  };

  const handleLike = (e: React.MouseEvent, noteId: string) => {
    e.stopPropagation();
    const updated = toggleLikeNote(noteId);
    setNotes(updated);
  };

  const handleReset = () => {
    if (window.confirm('Reset the sticky note wall to initial demonstration notes?')) {
      const reset = resetToDemoNotes();
      setNotes(reset);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);
    setIsSubmitting(true);

    setTimeout(() => {
      const result = submitStickyNote({
        message,
        author,
        color: selectedColor,
        honeypot,
      });

      if (!result.success) {
        setFormError(result.error || 'Failed to post note.');
        setIsSubmitting(false);
        return;
      }

      setNotes(getStickyNotes());
      setFormSuccess('Your note has been posted to the wall!');
      setIsSubmitting(false);

      setTimeout(() => {
        setComposerOpen(false);
        setMessage('');
        setAuthor('');
        setFormSuccess(null);
      }, 1200);
    }, 300);
  };

  const filteredNotes = notes.filter((n) => {
    if (selectedColorFilter === 'all') return true;
    return n.color === selectedColorFilter;
  });

  return (
    <div
      aria-label="Interactive Sticky-Note Message Wall"
      className="relative w-full min-h-screen px-6 md:px-12 lg:px-20 py-16 md:py-24 overflow-hidden"
    >
      {/* ── CINEMATIC DESK WORKSPACE BACKDROP ── */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src={images.stickyDesk}
          alt="Artisanal dark wood desk surface with journal and warm light"
          className="w-full h-full object-cover filter brightness-[0.35] contrast-125"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111411] via-transparent to-[#111411]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(17,20,17,0.85)_100%)]" />
      </div>

      {/* ── SECTION HEADER ── */}
      <div className="relative z-10 max-w-6xl mx-auto mb-12">
        <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
          <span>SECTION 08</span>
          <span aria-hidden="true">/</span>
          <span>THE MESSAGE WALL</span>
          <span aria-hidden="true">/</span>
          <span>COMMUNITY DISPATCHES</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[#FDFBF6] tracking-tight">
                Leave a Note
              </h2>
              <span className="font-hand text-xl text-[#B78A53] rotate-[-4deg] hidden sm:inline-block">
                ~ the guestbook ~
              </span>
            </div>
            <p className="text-sm font-sans text-[#A6B29A] max-w-xl">
              Drop a thought, feedback, or just say hi. This little space is yours.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleOpenComposer}
              className="px-5 py-2.5 bg-[#B78A53] hover:bg-[#d4a366] text-[#111411] font-semibold text-xs tracking-wider uppercase rounded-sm shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Plus size={16} />
              <span>Add a Note</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="p-2.5 border border-white/20 text-[#A6B29A] hover:text-[#F7F3E9] hover:bg-white/10 rounded-sm transition-colors cursor-pointer"
              title="Reset to initial demonstration notes"
              aria-label="Reset notes"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* ── FILTER & DEMO STATUS BAR ── */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#A6B29A]">
          {/* Color filter tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#173C32]/50 border border-white/10 rounded-sm">
            <button
              type="button"
              onClick={() => setSelectedColorFilter('all')}
              className={`px-2.5 py-1 rounded-sm transition-all cursor-pointer ${
                selectedColorFilter === 'all'
                  ? 'bg-white/20 text-[#FDFBF6] font-semibold'
                  : 'text-[#A6B29A] hover:text-white'
              }`}
            >
              All Notes ({notes.length})
            </button>
            {(Object.keys(COLOR_CONFIG) as NoteColor[]).map((cKey) => {
              const cfg = COLOR_CONFIG[cKey];
              const count = notes.filter((n) => n.color === cKey).length;
              return (
                <button
                  key={cKey}
                  type="button"
                  onClick={() => setSelectedColorFilter(cKey)}
                  className={`px-2.5 py-1 rounded-sm transition-all flex items-center gap-1.5 cursor-pointer ${
                    selectedColorFilter === cKey
                      ? 'bg-white/25 text-[#FDFBF6] font-semibold'
                      : 'text-[#A6B29A] hover:text-white'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: cfg.hex }}
                  />
                  <span className="capitalize">{cKey}</span>
                  <span className="text-[10px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Honest Demo Mode Indicator */}
          <div className="flex items-center gap-1.5 text-[11px] text-[#A6B29A]/80 bg-white/5 px-3 py-1.5 rounded-sm border border-white/10">
            <Sparkles size={12} className="text-[#B78A53]" />
            <span>Local demo mode · Stored in browser session</span>
          </div>
        </div>
      </div>

      {/* ── STICKY NOTES CANVAS GRID ── */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {filteredNotes.length === 0 ? (
          <div className="py-20 text-center bg-[#173C32]/20 border border-white/10 rounded-sm">
            <p className="font-hand text-2xl text-[#EAE1D1]">No notes found in this color category.</p>
            <button
              type="button"
              onClick={handleOpenComposer}
              className="mt-4 px-4 py-2 bg-[#B78A53] text-[#111411] text-xs font-semibold rounded-sm cursor-pointer"
            >
              Pin the first one!
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
            {filteredNotes.map((note) => {
              const cfg = COLOR_CONFIG[note.color] || COLOR_CONFIG.yellow;

              return (
                <div
                  key={note.id}
                  onClick={() => setZoomedNote(note)}
                  style={{
                    transform: `rotate(${note.rotation}deg)`,
                  }}
                  className={`group relative p-6 pb-5 rounded-sm shadow-[0_12px_24px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_35px_rgba(0,0,0,0.6)] hover:scale-[1.03] transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[220px] ${cfg.bgClass} ${cfg.textClass} border ${cfg.borderClass}`}
                >
                  {/* Top Scotch/Washi Tape Effect */}
                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: cfg.tapeColor }}
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-6 backdrop-blur-xs shadow-xs border border-black/5 transform rotate-[-1deg] pointer-events-none"
                  />

                  {/* Top Bar: Author & Demo Flag */}
                  <div className="flex items-center justify-between border-b border-black/10 pb-2 mb-3">
                    <span className="font-mono text-xs font-bold tracking-tight">
                      {note.author}
                    </span>
                    {note.isDemo ? (
                      <span className="text-[10px] font-mono tracking-wider opacity-60 uppercase">
                        Demo
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono tracking-wider opacity-75 text-emerald-800 uppercase font-semibold">
                        Visitor Note
                      </span>
                    )}
                  </div>

                  {/* Note Message (Handwritten Font) */}
                  <div className="flex-1 my-2">
                    <p className="font-hand text-2xl sm:text-2xl leading-snug tracking-wide select-none">
                      "{note.message}"
                    </p>
                  </div>

                  {/* Bottom Footer: Timestamp & Interactive Like Affordance */}
                  <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-mono">
                    <span className="opacity-60 text-[11px]">{note.timestamp}</span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => handleLike(e, note.id)}
                        className="flex items-center gap-1 opacity-80 hover:opacity-100 hover:scale-110 transition-all cursor-pointer p-1"
                        title="Give some love"
                        aria-label={`Like note by ${note.author}, currently ${note.likes} likes`}
                      >
                        <Heart size={14} className="fill-current" />
                        <span className="tabular-nums font-bold">{note.likes}</span>
                      </button>

                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── ADD A NOTE MODAL COMPOSER ── */}
      {composerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="composer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-lg bg-[#111411] border border-white/20 rounded-sm shadow-2xl p-6 sm:p-8 text-[#F7F3E9] max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="absolute top-5 right-5 p-2 text-[#A6B29A] hover:text-[#FDFBF6] hover:bg-white/10 rounded-sm transition-colors cursor-pointer"
              aria-label="Close note composer"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="border-b border-white/10 pb-4 mb-6 pr-8">
              <span className="text-xs font-mono text-[#B78A53] uppercase tracking-wider block mb-1">
                Guestbook Composer
              </span>
              <h3 id="composer-modal-title" className="font-serif text-3xl font-bold text-[#FDFBF6]">
                Leave a Sticky Note
              </h3>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field (hidden from screen reader / UI for spam mitigation) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="hp_field">Do not fill this</label>
                <input
                  id="hp_field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Message Field */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="note-message" className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider">
                    Your Message <span className="text-[#B78A53]">*</span>
                  </label>
                  <span
                    className={`text-xs font-mono ${
                      message.length > 200 ? 'text-red-400 font-bold' : 'text-[#A6B29A]'
                    }`}
                  >
                    {message.length} / 200
                  </span>
                </div>
                <textarea
                  id="note-message"
                  required
                  maxLength={200}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Drop a thought, review, encouragement, or say hi..."
                  className="w-full bg-[#173C32]/30 border border-white/15 focus:border-[#B78A53] focus:ring-1 focus:ring-[#B78A53] rounded-sm p-3 text-sm text-[#F7F3E9] placeholder-[#A6B29A]/50 font-sans focus:outline-none transition-colors"
                />
              </div>

              {/* Author Field */}
              <div>
                <label htmlFor="note-author" className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider block mb-2">
                  Display Name (Optional)
                </label>
                <input
                  id="note-author"
                  type="text"
                  maxLength={40}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Anand, Software Engineer"
                  className="w-full bg-[#173C32]/30 border border-white/15 focus:border-[#B78A53] focus:ring-1 focus:ring-[#B78A53] rounded-sm p-3 text-sm text-[#F7F3E9] placeholder-[#A6B29A]/50 font-sans focus:outline-none transition-colors"
                />
              </div>

              {/* Color Swatch Picker */}
              <div>
                <label className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider block mb-2">
                  Paper Note Color
                </label>
                <div className="flex items-center gap-3">
                  {(Object.keys(COLOR_CONFIG) as NoteColor[]).map((cKey) => {
                    const cfg = COLOR_CONFIG[cKey];
                    const isSelected = selectedColor === cKey;
                    return (
                      <button
                        key={cKey}
                        type="button"
                        onClick={() => setSelectedColor(cKey)}
                        className={`w-9 h-9 rounded-sm flex items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? 'ring-2 ring-white scale-110 shadow-lg'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: cfg.hex }}
                        title={cfg.name}
                        aria-label={`Select ${cfg.name} note color`}
                      >
                        {isSelected && <Tag size={14} className="text-[#111411]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Preview Box */}
              <div>
                <span className="text-[11px] font-mono text-[#A6B29A] uppercase tracking-wider block mb-2">
                  Live Preview
                </span>
                <div
                  className={`p-5 rounded-sm border ${COLOR_CONFIG[selectedColor].bgClass} ${COLOR_CONFIG[selectedColor].borderClass} ${COLOR_CONFIG[selectedColor].textClass} shadow-md`}
                >
                  <div className="flex items-center justify-between text-xs font-mono opacity-80 border-b border-black/10 pb-1.5 mb-2">
                    <span className="font-bold">{author.trim() || 'Kind Visitor'}</span>
                    <span>Preview</span>
                  </div>
                  <p className="font-hand text-xl min-h-[44px]">
                    {message.trim() ? `"${message}"` : '"Your message will appear here in tactile handwritten ink..."'}
                  </p>
                </div>
              </div>

              {/* Feedback messages */}
              {formError && (
                <div className="flex items-center gap-2 text-xs text-red-300 bg-red-950/50 p-3 rounded-sm border border-red-800">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess && (
                <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-950/50 p-3 rounded-sm border border-emerald-800">
                  <CheckCircle size={15} className="shrink-0" />
                  <span>{formSuccess}</span>
                </div>
              )}

              {/* Submit / Cancel Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="px-4 py-2 border border-white/20 text-[#A6B29A] hover:text-[#FDFBF6] text-xs font-mono uppercase rounded-sm cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || message.trim().length === 0}
                  className="px-6 py-2 bg-[#B78A53] hover:bg-[#d4a366] disabled:opacity-50 disabled:cursor-not-allowed text-[#111411] text-xs font-semibold uppercase tracking-wider rounded-sm shadow-md transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  {isSubmitting ? (
                    <span>Posting Note...</span>
                  ) : (
                    <>
                      <Sparkles size={14} />
                      <span>Post to Wall</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── ZOOMED NOTE MAGNIFIER MODAL ── */}
      {zoomedNote && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150"
        >
          <div
            className={`relative w-full max-w-md p-8 sm:p-10 rounded-sm shadow-2xl border ${COLOR_CONFIG[zoomedNote.color].bgClass} ${COLOR_CONFIG[zoomedNote.color].borderClass} ${COLOR_CONFIG[zoomedNote.color].textClass}`}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setZoomedNote(null)}
              className="absolute top-4 right-4 p-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
              aria-label="Close note view"
            >
              <X size={20} />
            </button>

            {/* Washi tape */}
            <div
              aria-hidden="true"
              style={{ backgroundColor: COLOR_CONFIG[zoomedNote.color].tapeColor }}
              className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-7 shadow-xs border border-black/5 transform rotate-[1deg]"
            />

            <div className="border-b border-black/10 pb-3 mb-4">
              <span className="font-mono text-xs opacity-60 uppercase block">From:</span>
              <h3 className="font-mono text-xl font-bold tracking-tight">
                {zoomedNote.author}
              </h3>
            </div>

            <p className="font-hand text-3xl sm:text-4xl leading-snug my-6">
              "{zoomedNote.message}"
            </p>

            <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono opacity-80">
              <span>{zoomedNote.timestamp}</span>
              <div className="flex items-center gap-1">
                <Heart size={14} className="fill-current" />
                <span className="font-bold">{zoomedNote.likes} hearts</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setZoomedNote(null)}
                className="px-4 py-1.5 text-xs font-mono uppercase bg-black/10 hover:bg-black/20 rounded-sm cursor-pointer transition-colors"
              >
                Close Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
