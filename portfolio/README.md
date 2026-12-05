# Tamilselvan K — Cinematic Editorial Developer Portfolio

An interactive, scroll-driven 3D magazine portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Scroll-Driven 3D Magazine Reader**: Continuous scrolling rotates pages in 3D space along a bound left spine with paper curvature, dynamic lighting shadows, verso back faces, stacked page edges, and optional procedural paper-rustle Web Audio feedback.
- **9 Editorial Sections**:
  1. **Hero & Prologue**: Full-bleed mountain landscape, editorial masthead, and direct actions.
  2. **About Me**: Warm ivory paper spread with taped portrait, resume summary, and philosophy card.
  3. **Technical Arsenal**: Filterable competencies across Programming, Web, Database, Core CS, and DevOps.
  4. **Featured Projects**: Asymmetric project cards with architecture deep-dive modals.
  5. **Academic Dossier**: Institutional transcript registry for VSB Engineering College (Anna University), HSC, and SSLC.
  6. **Internship Experience**: Infosys Virtual Internship spotlight card.
  7. **Official Certificates**: Framed parchment diplomas with metallic seals and syllabus inspector modals.
  8. **Interactive Sticky-Note Wall**: Tactile multi-color paper notes with live preview composer, validation, spam honeypot, rate limiting, likes, and local demo persistence.
  9. **Contact & Epilogue**: Direct channels, copy-to-clipboard actions, and inquiry form.

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Replacing Content, Links & Images

All portfolio copy, education records, project specs, certification URLs, social links, and image imports are centralized in:

- `src/lib/portfolio-data.ts`

### Placeholder Assets to Replace

Replace the files in `src/assets/images/` (or update their imports in `src/lib/portfolio-data.ts`):

- `hero_mountain_cinematic_*.jpg` — Hero & Contact background landscape (`16:9`)
- `about_editorial_portrait_*.jpg` — About Me editorial portrait (`3:4`)
- `project_adaptive_learning_*.jpg` — AI Driven Adaptive Learning preview (`16:9`)
- `project_sentiment_analysis_*.jpg` — Play Store Sentiment Analysis preview (`16:9`)
- `project_library_system_*.jpg` — Smart Library Management System preview (`16:9`)
- `sticky_wall_desk_surface_*.jpg` — Sticky-Note Wall desk backdrop (`16:9`)

### Connecting a Real Backend for Sticky Notes

The sticky-note persistence adapter is isolated in `src/lib/sticky-notes-storage.ts`. Currently it runs in local demo mode using `localStorage`. Swap `getStickyNotes` and `submitStickyNote` with API calls to connect a persistent database.
