/* Drawings for the office slides. Every colour is a token, so they follow the theme. */
import type { ReactNode } from 'react';

export type Mood = 'angry' | 'flat' | 'happy';
export type Look = 'short' | 'long' | 'glasses';

/** A person whose face shows how the message went. */
export function Face({
  look = 'short',
  mood = 'happy',
  color = 'var(--c1)',
}: {
  look?: Look;
  mood?: Mood;
  color?: string;
}) {
  const mouth = { angry: 'M25 39q7-6 14 0', flat: 'M26 37h12', happy: 'M25 34q7 7 14 0' }[mood];
  return (
    <svg className="office-face" viewBox="0 0 64 64" aria-hidden="true">
      {look === 'long' && <path d="M13 52V29a19 19 0 0 1 38 0v23z" fill="var(--ink)" />}
      <path d="M8 64a24 17 0 0 1 48 0z" fill={color} />
      <circle cx="32" cy="30" r="15" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M17 28a15 15 0 0 1 30 0c-5-5-9-7-15-7s-10 2-15 7z" fill="var(--ink)" />
      <g
        key={mood}
        className="office-pop"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d={`M26 30h.1M38 30h.1${mood === 'angry' ? 'M22 25l6 2M42 25l-6 2' : ''}`} strokeWidth="3" />
        <path d={mouth} />
      </g>
      {look === 'glasses' && (
        <g fill="none" stroke="var(--ink)" strokeWidth="1.6">
          <circle cx="26" cy="30" r="4.5" />
          <circle cx="38" cy="30" r="4.5" />
          <path d="M30.5 30h3" />
        </g>
      )}
    </svg>
  );
}

export function Robot({ mood = 'happy', color = 'var(--accent)' }: { mood?: Mood; color?: string }) {
  const mouth = { angry: 'M47 55q13-8 26 0', flat: 'M49 53h22', happy: 'M46 49q14 10 28 0' }[mood];
  return (
    <svg className="office-robot" viewBox="0 0 120 116" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 17V9M34 84H20v14M86 84h14v14" fill="none" />
        <circle cx="60" cy="7" r="4.5" fill="var(--warn)" />
        <rect x="34" y="72" width="52" height="41" rx="10" fill={color} />
        <rect x="23" y="17" width="74" height="50" rx="15" fill="var(--accent-soft)" />
        <g key={mood} className="office-pop" fill="none" strokeWidth="4">
          <path d="M46 37h.1M74 37h.1" strokeWidth="9" />
          <path d={mouth} />
        </g>
      </g>
    </svg>
  );
}

const ICONS = {
  notice: <path d="M4 10v4h3l9 4V6l-9 4zM19 9.5a4 4 0 0 1 0 5M8 14.5l1 4.5h2l-1-3.5" />,
  reply: <path d="M9 6 4 11l5 5M4 11h10a6 6 0 0 1 6 6v1" />,
  ask: <path d="M4 5h16v11h-8l-5 4v-4H4zM10 9a2 2 0 1 1 2.5 2v.5M12.5 13.800h.1" />,
  invite: <path d="M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4M9 15l2 2 4-4" />,
  person: <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.5 20a7.5 6 0 0 1 15 0" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.1M4.5 12h.1M4.5 18h.1" />,
  check: <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM9 12l2 2 4-4" />,
  table: <path d="M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14" />,
  report: <path d="M6 3h9l4 4v14H6zM9 9h3M9 13h7M9 17h7" />,
  screen: <path d="M3 4h18v12H3zM12 16v4M8 20h8M7 8h6M7 12h10" />,
  paste: <path d="M8 5H5v16h14V5h-3M8 3h8v4H8zM9 12h6M9 16h4" />,
  formula: <path d="M17 5H7l5 7-5 7h10" />,
  translate: <path d="M3 5h10M8 3v2M11 5c-1 4-4 7-8 8M5 8c1 3 4 5 7 5M12 21l4.5-10L21 21M13.5 18h6" />,
  back: <path d="M4 9h13a4 4 0 0 1 0 8H8M8 5 4 9l4 4" />,
  picture: <path d="M4 4h16v16H4zM4 16l5-5 5 5 2-2 4 4M15 8.5h.1" />,
  video: <path d="M3 5h18v14H3zM10 9v6l5-3z" />,
  voice: (
    <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  ),
  words: <path d="M5 7V5h14v2M12 5v14M9 19h6" />,
  label: <path d="M4 4h8l8 8-8 8-8-8zM8.5 8.5h.1" />,
  save: <path d="M5 4h14v17l-7-5-7 5z" />,
  lock: <path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3M12 15v2" />,
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  pen: <path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4" />,
  idea: <path d="M12 3a6 6 0 0 1 3.5 11c-.5.5-.5 1-.5 2H9c0-1 0-1.5-.5-2A6 6 0 0 1 12 3zM9.5 20h5" />,
  dice: <path d="M4 4h16v16H4zM8.5 8.5h.1M15.5 8.5h.1M12 12h.1M8.5 15.5h.1M15.5 15.5h.1" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-2 1.5A17 17 0 0 1 3.5 6 1.5 1.5 0 0 1 5 4z" />
  ),
  home: <path d="M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6" />,
  key: <path d="M8 11a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM11 12l8-8M16 7l3 3M13.5 9.5l2 2" />,
  money: <path d="M3 6h18v12H3zM12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM6 9h.1M18 15h.1" />,
  short: <path d="M6 9h12M6 15h7" />,
  long: <path d="M4 5h16M4 10h16M4 15h16M4 20h10" />,
  smile: <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM9 10h.1M15 10h.1M8 14q4 4 8 0" />,
  tie: <path d="M9 3h6l-1.5 4 2.5 9-4 5-4-5 2.5-9z" />,
} satisfies Record<string, ReactNode>;

export type IconId = keyof typeof ICONS;

export function Icon({ id }: { id: IconId }) {
  return (
    <svg
      className="office-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[id]}
    </svg>
  );
}
