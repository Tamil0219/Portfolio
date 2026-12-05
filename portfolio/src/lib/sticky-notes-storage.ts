/**
 * Storage adapter and data layer for the Interactive Sticky-Note Wall.
 * Supports local demo storage (localStorage) with seed data, optimistic updates,
 * input sanitization, character budgeting, and rate-limiting.
 */

export type NoteColor = 'yellow' | 'pink' | 'sage' | 'blue' | 'lavender';

export interface StickyNote {
  id: string;
  message: string;
  author: string;
  color: NoteColor;
  timestamp: string;
  likes: number;
  rotation: number; // visual tilt in degrees
  isDemo?: boolean;
}

export const COLOR_CONFIG: Record<
  NoteColor,
  {
    name: string;
    bgClass: string;
    borderClass: string;
    textClass: string;
    accentClass: string;
    tapeColor: string;
    hex: string;
  }
> = {
  yellow: {
    name: 'Pale Yellow',
    bgClass: 'bg-[#FEF9C3]',
    borderClass: 'border-[#FDE047]',
    textClass: 'text-[#422006]',
    accentClass: 'text-[#854D0E]',
    tapeColor: 'rgba(253, 224, 71, 0.45)',
    hex: '#FEF9C3',
  },
  pink: {
    name: 'Soft Pink',
    bgClass: 'bg-[#FCE7F3]',
    borderClass: 'border-[#F472B6]',
    textClass: 'text-[#500724]',
    accentClass: 'text-[#9D174D]',
    tapeColor: 'rgba(244, 114, 182, 0.45)',
    hex: '#FCE7F3',
  },
  sage: {
    name: 'Sage Green',
    bgClass: 'bg-[#DCFCE7]',
    borderClass: 'border-[#86EFAC]',
    textClass: 'text-[#052E16]',
    accentClass: 'text-[#166534]',
    tapeColor: 'rgba(134, 239, 172, 0.45)',
    hex: '#DCFCE7',
  },
  blue: {
    name: 'Muted Blue',
    bgClass: 'bg-[#E0F2FE]',
    borderClass: 'border-[#7DD3FC]',
    textClass: 'text-[#082F49]',
    accentClass: 'text-[#0369A1]',
    tapeColor: 'rgba(125, 211, 252, 0.45)',
    hex: '#E0F2FE',
  },
  lavender: {
    name: 'Light Lavender',
    bgClass: 'bg-[#F3E8FF]',
    borderClass: 'border-[#D8B4FE]',
    textClass: 'text-[#3B0764]',
    accentClass: 'text-[#7E22CE]',
    tapeColor: 'rgba(216, 180, 254, 0.45)',
    hex: '#F3E8FF',
  },
};

const STORAGE_KEY = 'tamilselvan_sticky_notes_v1';
const LAST_SUBMIT_KEY = 'tamilselvan_sticky_notes_last_submit';

export const INITIAL_DEMO_NOTES: StickyNote[] = [
  {
    id: 'demo-1',
    message: 'All the best for your journey! Inspiring drive towards intelligent systems.',
    author: 'Priya R.',
    color: 'yellow',
    timestamp: 'Yesterday at 4:15 PM',
    likes: 12,
    rotation: -1.8,
    isDemo: true,
  },
  {
    id: 'demo-2',
    message: 'Amazing portfolio! The editorial layout and typography feel like a real magazine.',
    author: 'Marcus Vance',
    color: 'pink',
    timestamp: '2 days ago',
    likes: 18,
    rotation: 2.1,
    isDemo: true,
  },
  {
    id: 'demo-3',
    message: 'Keep building! Strong foundation in OOP and Java will take you very far.',
    author: 'Anand K.',
    color: 'sage',
    timestamp: '3 days ago',
    likes: 9,
    rotation: -0.9,
    isDemo: true,
  },
  {
    id: 'demo-4',
    message: 'Loved the design! The warm paper and cinematic photo contrast is breathtaking.',
    author: 'Sarah T.',
    color: 'blue',
    timestamp: '4 days ago',
    likes: 15,
    rotation: 1.4,
    isDemo: true,
  },
  {
    id: 'demo-5',
    message: "You're going places! Great work on the adaptive learning and exam generator.",
    author: 'Karthik M.',
    color: 'lavender',
    timestamp: '5 days ago',
    likes: 21,
    rotation: -2.3,
    isDemo: true,
  },
  {
    id: 'demo-6',
    message: 'Best of luck with your software engineering goals! Proud to see your dedication.',
    author: 'Divya S.',
    color: 'yellow',
    timestamp: '1 week ago',
    likes: 7,
    rotation: 1.2,
    isDemo: true,
  },
];

export function getStickyNotes(): StickyNote[] {
  if (typeof window === 'undefined') return INITIAL_DEMO_NOTES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEMO_NOTES));
      return INITIAL_DEMO_NOTES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DEMO_NOTES;
  } catch (err) {
    console.error('Failed to load sticky notes from localStorage:', err);
    return INITIAL_DEMO_NOTES;
  }
}

export function saveStickyNotes(notes: StickyNote[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error('Failed to save sticky notes to localStorage:', err);
  }
}

export function sanitizeText(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .trim();
}

export interface SubmitNoteParams {
  message: string;
  author?: string;
  color: NoteColor;
  honeypot?: string; // spam protection
}

export interface SubmitResult {
  success: boolean;
  note?: StickyNote;
  error?: string;
}

export function submitStickyNote(params: SubmitNoteParams): SubmitResult {
  // Honeypot spam check
  if (params.honeypot && params.honeypot.trim() !== '') {
    return { success: false, error: 'Submission rejected by security check.' };
  }

  // Rate limiting: 10s cooldown
  const now = Date.now();
  if (typeof window !== 'undefined') {
    const lastSubmit = parseInt(localStorage.getItem(LAST_SUBMIT_KEY) || '0', 10);
    if (now - lastSubmit < 10000) {
      const waitSec = Math.ceil((10000 - (now - lastSubmit)) / 1000);
      return {
        success: false,
        error: `Please wait ${waitSec} second${waitSec > 1 ? 's' : ''} before posting another note.`,
      };
    }
  }

  const rawMessage = params.message.trim();
  if (!rawMessage) {
    return { success: false, error: 'Please enter a message for your note.' };
  }

  if (rawMessage.length > 200) {
    return { success: false, error: 'Notes are limited to 200 characters.' };
  }

  const sanitizedMessage = sanitizeText(rawMessage);
  const author = params.author?.trim() ? sanitizeText(params.author.trim()) : 'Kind Visitor';

  // Random gentle rotation between -2.5 and +2.5 degrees
  const rotation = parseFloat(((Math.random() * 5) - 2.5).toFixed(1));

  const newNote: StickyNote = {
    id: `note-${now}-${Math.random().toString(36).substring(2, 6)}`,
    message: sanitizedMessage,
    author: author,
    color: params.color,
    timestamp: 'Just now',
    likes: 1,
    rotation,
    isDemo: false,
  };

  const currentNotes = getStickyNotes();
  const updatedNotes = [newNote, ...currentNotes];
  saveStickyNotes(updatedNotes);

  if (typeof window !== 'undefined') {
    localStorage.setItem(LAST_SUBMIT_KEY, now.toString());
  }

  return { success: true, note: newNote };
}

export function toggleLikeNote(noteId: string): StickyNote[] {
  const current = getStickyNotes();
  const updated = current.map((n) => {
    if (n.id === noteId) {
      return { ...n, likes: n.likes + 1 };
    }
    return n;
  });
  saveStickyNotes(updated);
  return updated;
}

export function resetToDemoNotes(): StickyNote[] {
  saveStickyNotes(INITIAL_DEMO_NOTES);
  return INITIAL_DEMO_NOTES;
}
