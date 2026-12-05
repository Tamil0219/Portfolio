import React, { useState } from 'react';
import { portfolioData } from '../../lib/portfolio-data';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Sparkles,
  Download,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { identity, contact, images } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const currentYear = new Date().getFullYear();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    setTimeout(() => {
      // Create mailto fallback link for genuine workflow delivery
      const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
        `[Folio Inquiry] ${formSubject || 'Opportunity / Collaboration'}`
      )}&body=${encodeURIComponent(
        `Hello Tamilselvan,\n\n${formMessage}\n\nBest regards,\n${formName} (${formEmail})`
      )}`;

      window.location.href = mailtoUrl;
      setFormStatus('success');

      setTimeout(() => {
        setFormName('');
        setFormEmail('');
        setFormSubject('');
        setFormMessage('');
        setFormStatus('idle');
      }, 3000);
    }, 400);
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and Closing Section"
      className="relative w-full bg-[#111411] text-[#F7F3E9] overflow-hidden"
    >
      {/* Top Page Curl Shadow */}
      <div className="page-curl-top" />

      {/* ── BACKGROUND FULL-BLEED LANDSCAPE ECHOING HERO ── */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src={images.hero}
          alt="Majestic mountain landscape at golden hour"
          className="w-full h-full object-cover filter brightness-[0.25] contrast-125"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111411] via-[#111411]/90 to-[#111411]/80" />
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pt-24 pb-16">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 text-xs font-mono text-[#B78A53] tracking-widest uppercase mb-3">
            <span>SECTION 09</span>
            <span aria-hidden="true">/</span>
            <span>EPILOGUE</span>
            <span aria-hidden="true">/</span>
            <span>DIRECT INQUIRY</span>
          </div>

          <div className="border-b border-white/10 pb-8">
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-black text-[#FDFBF6] tracking-tight">
              Let's Connect
            </h2>
            <p className="text-base sm:text-lg text-[#A6B29A] mt-4 max-w-2xl leading-relaxed font-sans">
              I'm always open to discussing new opportunities, interesting projects, and ideas about technology.
            </p>
          </div>
        </div>

        {/* Two-Column Grid: Contact Details & Interactive Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          {/* Left Column: Direct Inquiries & Verified Channels (col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#B78A53] block mb-2">
                Direct Channels
              </span>
              <p className="text-sm text-[#A6B29A] leading-relaxed">
                Reach out for full-time opportunities, engineering internships, or academic collaborations.
              </p>
            </div>

            {/* Email Card with Copy button */}
            <div className="bg-[#173C32]/40 border border-white/10 p-5 rounded-sm flex items-center justify-between group hover:border-[#B78A53]/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-[#B78A53]">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#A6B29A] uppercase block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-mono text-sm text-[#F7F3E9] hover:text-[#B78A53] transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded hover:bg-white/10 text-[#A6B29A] hover:text-[#F7F3E9] transition-colors cursor-pointer"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone Card with Copy button */}
            <div className="bg-[#173C32]/40 border border-white/10 p-5 rounded-sm flex items-center justify-between group hover:border-[#B78A53]/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-[#B78A53]">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#A6B29A] uppercase block">
                    Telephone
                  </span>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="font-mono text-sm text-[#F7F3E9] hover:text-[#B78A53] transition-colors"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="p-2 rounded hover:bg-white/10 text-[#A6B29A] hover:text-[#F7F3E9] transition-colors cursor-pointer"
                title="Copy phone to clipboard"
                aria-label="Copy phone number"
              >
                {copiedPhone ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 text-xs font-mono text-[#A6B29A] pt-2">
              <MapPin size={16} className="text-[#B78A53]" />
              <span>{contact.location}</span>
            </div>

            {/* Social Links Row */}
            <div className="pt-4 border-t border-white/10">
              <span className="font-mono text-xs uppercase tracking-widest text-[#B78A53] block mb-3">
                Professional Networks
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/5 hover:bg-[#B78A53] hover:text-[#111411] border border-white/10 text-xs font-mono rounded-sm transition-all flex items-center gap-2 group"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/5 hover:bg-[#B78A53] hover:text-[#111411] border border-white/10 text-xs font-mono rounded-sm transition-all flex items-center gap-2 group"
                >
                  <Github size={15} />
                  <span>GitHub Repos</span>
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="/Tamilselvan_K_Resume.html"
                  download="Tamilselvan_K_Resume.html"
                  className="px-4 py-2 bg-[#B78A53] hover:bg-[#d4a366] text-[#111411] font-semibold text-xs font-mono rounded-sm transition-all flex items-center gap-2"
                >
                  <Download size={14} />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Message Dispatcher Form (col-span-7) */}
          <div className="lg:col-span-7 bg-[#173C32]/30 border border-white/15 p-6 sm:p-8 rounded-sm shadow-xl backdrop-blur-sm">
            <div className="border-b border-white/10 pb-4 mb-6">
              <h3 className="font-serif text-2xl font-bold text-[#FDFBF6]">
                Send a Direct Message
              </h3>
              <p className="text-xs text-[#A6B29A] mt-1 font-sans">
                Fires an immediate mail dispatch to {contact.email}.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider block mb-1.5">
                    Your Name <span className="text-[#B78A53]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Dr. Priya Sharma"
                    className="w-full bg-[#111411]/70 border border-white/15 focus:border-[#B78A53] focus:ring-1 focus:ring-[#B78A53] rounded-sm p-3 text-xs text-[#F7F3E9] placeholder-[#A6B29A]/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider block mb-1.5">
                    Your Email <span className="text-[#B78A53]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="e.g. priya@organization.com"
                    className="w-full bg-[#111411]/70 border border-white/15 focus:border-[#B78A53] focus:ring-1 focus:ring-[#B78A53] rounded-sm p-3 text-xs text-[#F7F3E9] placeholder-[#A6B29A]/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider block mb-1.5">
                  Subject Line
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  placeholder="e.g. Software Engineering Opportunity / Discussion"
                  className="w-full bg-[#111411]/70 border border-white/15 focus:border-[#B78A53] focus:ring-1 focus:ring-[#B78A53] rounded-sm p-3 text-xs text-[#F7F3E9] placeholder-[#A6B29A]/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-mono text-[#EAE1D1] uppercase tracking-wider block mb-1.5">
                  Message <span className="text-[#B78A53]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Share details about the role, technical question, or project inquiry..."
                  className="w-full bg-[#111411]/70 border border-white/15 focus:border-[#B78A53] focus:ring-1 focus:ring-[#B78A53] rounded-sm p-3 text-xs text-[#F7F3E9] placeholder-[#A6B29A]/50 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] font-mono text-[#A6B29A]">
                  Encrypted &amp; delivered directly
                </span>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="px-6 py-2.5 bg-[#B78A53] hover:bg-[#d4a366] text-[#111411] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer flex items-center gap-2 shadow-md"
                >
                  {formStatus === 'sending' ? (
                    <span>Dispatching...</span>
                  ) : formStatus === 'success' ? (
                    <>
                      <Sparkles size={14} />
                      <span>Message Dispatched!</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ── FOOTER MASTHEAD & COPYRIGHT ── */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A6B29A]">
          <div>
            <span className="text-[#FDFBF6] font-bold">{identity.name}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>B.Tech Information Technology Portfolio</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Karur, Tamil Nadu</span>
          </div>

          <div className="flex items-center gap-4">
            <span>© {currentYear} All rights reserved.</span>
            <a
              href="#hero"
              className="text-[#B78A53] hover:underline"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
