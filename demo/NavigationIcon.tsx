import type { ReactNode } from 'react';
import { Icon } from '../src/entries/icon';
import { Check, ChevronDown, ChevronRight, Clock, Minus, Star } from '../src/internal/icons';

const size = 18;
const panel = <rect x="3" y="4" width="18" height="16" rx="2" />;
const ring = <circle cx="12" cy="12" r="8" />;
const dot = <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />;
const lines = <path d="M4 6h16M4 12h16M4 18h16" />;
const grid = <>{panel}<path d="M9 4v16m6-16v16M3 9.5h18M3 14.5h18" /></>;
const sparkle = <path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z" />;
const icons: Record<string, ReactNode> = {
  '◫': <>{panel}<path d="M10 4v16" /></>,
  '⌘': <path d="M8 8H5.5A2.5 2.5 0 1 1 8 5.5V18.5a2.5 2.5 0 1 1-2.5-2.5h13a2.5 2.5 0 1 1-2.5 2.5v-13A2.5 2.5 0 1 1 18.5 8Z" />,
  '▦': grid, '▥': <>{panel}<path d="M9 4v16m6-16v16" /></>,
  '↑': <path d="M12 21V3m-7 7 7-7 7 7" />,
  '◉': <>{ring}{dot}</>, '⊙': <>{ring}{dot}</>,
  '▢': panel, '▤': <>{panel}<path d="M6 9h12M6 12h12M6 15h12" /></>,
  '▣': <>{panel}<rect x="8" y="8" width="8" height="8" rx="1" fill="currentColor" /></>,
  '◌': ring, '◦': <circle cx="12" cy="12" r="5" />, '●': <circle cx="12" cy="12" r="7" fill="currentColor" />,
  '▰': <rect x="2" y="9" width="20" height="6" rx="3" />,
  '⇄': <path d="M3 8h17l-4-4M21 16H4l4 4" />,
  '①': <>{ring}<path d="m10 10 2-2v8" /></>,
  '◇': <path d="m12 3 9 9-9 9-9-9Z" />,
  '☷': <path d="M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13" />,
  '⋮': <path d="M12 5v.1m0 6.9v.1m0 6.9v.1" strokeWidth="3.5" />,
  '⇢': <path d="M3 12h2m3 0h13m-6-6 6 6-6 6" />,
  '↗': <path d="m4 20 16-16M8 4h12v12" />, '▏': <path d="M12 3v18" />,
  '⇲': <path d="m4 4 16 16M8 20h12V8" />,
  '✧': sparkle, '✦': <g fill="currentColor">{sparkle}</g>,
  '↔': <path d="M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5" />,
  '↝': <path d="M2 14q4-10 9-3t10-1m-5-3 5 3-2 5" />,
  '⌃': <path d="m5 15 7-6 7 6" />,
  '⟳': <path d="M20 9a8 8 0 1 0 0 6m0-12v6h-6" />,
  '✳': <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" />,
  '↕': <path d="M12 2v20M7 7l5-5 5 5M7 17l5 5 5-5" />,
  '⇅': <path d="M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4" />,
  '▧': <>{panel}<path d="m4 17 5-5 4 3 3-5 4 5" /></>,
  '☑': <>{panel}<path d="m7 12 3 3 7-7" /></>,
  '◐': <>{ring}<path d="M12 4a8 8 0 0 0 0 16Z" fill="currentColor" /></>,
  '∗': <path d="M12 5v14M6 8l12 8M6 16l12-8" />,
  '#': <path d="M10 3 7 21m10-18-3 18M4 9h16M3 15h16" />,
  '◧': <>{panel}<path d="M4 5h8v14H4z" fill="currentColor" /></>,
  '@': <><circle cx="12" cy="12" r="3.5" /><path d="M16 8v6c0 3 5 2 5-2a9 9 0 1 0-4 7.5" /></>,
  '⌥': <path d="M2 5h5l9 14h6M13 5h8" />,
  'T': <path d="M4 5h16m-8 0v14m-4 0h8" />, '▭': panel,
  '☰': lines, '≡': lines, '·': dot,
  '⚓': <><circle cx="12" cy="5" r="2" /><path d="M12 7v13M8 10h8M3 14q1 5 9 6 8-1 9-6" /></>,
  '⌖': <>{ring}<path d="M12 1v6m0 10v6M1 12h6m10 0h6" /></>,
  '▱': <path d="m7 5 15 1-5 13-15-1Z" />,
};

export function NavigationIcon({ glyph }: { glyph: string }) {
  switch (glyph) {
    case '⌄': return <ChevronDown size={size} />;
    case '›': return <ChevronRight size={size} />;
    case '✓': return <Check size={size} />;
    case '◷': return <Clock size={size} />;
    case '―': case '━': return <Minus size={size} />;
    case '★': return <Star size={size} />;
    case '⚙': return <Icon name="settings" size={size} />;
    case 'ⓘ': return <Icon name="info" size={size} />;
    case '⌕': return <Icon name="search" size={size} />;
    case '⋯': return <Icon name="more" size={size} />;
    default: return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{icons[glyph] ?? panel}</svg>;
  }
}
