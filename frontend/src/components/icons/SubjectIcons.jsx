// Pure SVG icons — Red Theme
const icons = {
  // Programming
  Python: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M15.9 2C11.2 2 9 4.1 9 7.5V10h7v1H6.5C3.5 11 2 13.2 2 16.1c0 3 1.5 5 4.5 5.8l1.5.3V24c0 3.4 2.2 6 6.9 6 4.8 0 7.1-2.6 7.1-6v-3H15V20h8.5c3 0 4.5-2 4.5-5s-1.5-5-4.5-5.8L22 9V7.5C22 4.1 19.8 2 15.9 2zm-.1 4a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" fill="#ff4d4d" />
      <path d="M16.1 30C20.8 30 23 27.9 23 24.5V22h-7v-1h9.5c3 0 4.5-2 4.5-5.1 0-3-1.5-5-4.5-5.8L24 9.7V8c0-3.4-2.2-6-6.9-6-4.8 0-7.1 2.6-7.1 6v3H17V12H8.5C5.5 12 4 14 4 17s1.5 5 4.5 5.8l1.5.3V24c0 3.4 2.2 6 6.9 6 4.8 0 7.1-2.6 7.1-6zm.1-4a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="#fab1a0" />
    </svg>
  ),
  JavaScript: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="4" fill="#ff4d4d" />
      <path d="M8.9 24.5l2.3-1.4c.4.8.8 1.4 1.7 1.4.9 0 1.4-.3 1.4-1.8V14h2.8v8.8c0 2.9-1.7 4.2-4.1 4.2-2.2 0-3.5-1.1-4.1-2.5zM19.3 24.2l2.3-1.3c.6 1 1.3 1.7 2.7 1.7 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.8l-.7-.3c-2-.8-3.3-1.9-3.3-4.1 0-2 1.5-3.6 3.9-3.6 1.7 0 2.9.6 3.8 2.1l-2.1 1.4c-.4-.8-1-1.1-1.7-1.1-.8 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.3 1 3.6 2 3.6 4.3 0 2.5-1.9 3.8-4.5 3.8-2.5 0-4.1-1.2-4.9-2.8z" fill="#0d1117" />
    </svg>
  ),
  React: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="3" fill="#ff7675" />
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#ff7675" strokeWidth="1.5" fill="none" />
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#ff7675" strokeWidth="1.5" fill="none" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#ff7675" strokeWidth="1.5" fill="none" transform="rotate(120 16 16)" />
    </svg>
  ),
  SQL: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <ellipse cx="16" cy="9" rx="12" ry="5" fill="#d63031" />
      <path d="M4 9v6c0 2.8 5.4 5 12 5s12-2.2 12-5V9" fill="#d63031" opacity=".7" />
      <path d="M4 15v6c0 2.8 5.4 5 12 5s12-2.2 12-5v-6" fill="#d63031" opacity=".5" />
      <ellipse cx="16" cy="9" rx="12" ry="5" fill="none" stroke="#f5f5f5" strokeWidth="1" opacity=".3" />
    </svg>
  ),
  Git: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M29.5 14.6L17.4 2.5a1.7 1.7 0 00-2.4 0L12.5 5l3 3a2 2 0 012.6 2.6l2.9 2.9a2 2 0 112.4 2.4 2 2 0 01-2-.4l-2.7-2.8v7a2 2 0 11-2.4 0V12.5A2 2 0 0114 10l-2.9-2.9-7.6 7.6a1.7 1.7 0 000 2.4l12.1 12.1a1.7 1.7 0 002.4 0l11.5-11.5a1.7 1.7 0 000-2.4z" fill="#ff4d4d" />
    </svg>
  ),
  // Science
  Physics: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="3" fill="#ff4d4d" />
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#ff4d4d" strokeWidth="1.5" fill="none" />
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#ff7675" strokeWidth="1.5" fill="none" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#ee5253" strokeWidth="1.5" fill="none" transform="rotate(120 16 16)" />
    </svg>
  ),
  Chemistry: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M12 4h8v10l6 12H6L12 14V4z" fill="none" stroke="#ff4d4d" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 20h12" stroke="#ff4d4d" strokeWidth="1" opacity=".5" />
      <circle cx="13" cy="22" r="1.5" fill="#fab1a0" />
      <circle cx="17" cy="24" r="1.5" fill="#ff7675" />
      <circle cx="21" cy="22" r="1.5" fill="#ee5253" />
      <rect x="10" y="4" width="12" height="2" rx="1" fill="#ff4d4d" opacity=".3" />
    </svg>
  ),
  Biology: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 4C10 4 8 8 8 12c0 3 1.5 5.5 4 7-2.5 1.5-4 4-4 7 0 4 2 6 8 6s8-2 8-6c0-3-1.5-5.5-4-7 2.5-1.5 4-4 4-7 0-4-2-8-8-8z" fill="none" stroke="#ff7675" strokeWidth="1.5" />
      <path d="M11 14h10M12 18h8" stroke="#ff7675" strokeWidth="1" opacity=".6" />
    </svg>
  ),
  Astronomy: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="6" fill="#161b22" stroke="#ffd700" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" fill="#ffd700" opacity=".4" />
      <ellipse cx="16" cy="16" rx="13" ry="4" stroke="#ffd700" strokeWidth="1" fill="none" opacity=".6" />
      <circle cx="29" cy="16" r="2" fill="#ffd700" />
    </svg>
  ),
  Neuroscience: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 6c-5.5 0-9 3.5-9 8 0 3 1.5 5 4 6.5v3.5h10V20.5c2.5-1.5 4-3.5 4-6.5 0-4.5-3.5-8-9-8z" fill="none" stroke="#e84393" strokeWidth="1.5" />
      <path d="M16 6v20M11 12c0 0 3 2 5 2s5-2 5-2M11 17c0 0 3 2 5 2s5-2 5-2" stroke="#e84393" strokeWidth="1" opacity=".5" />
    </svg>
  ),
  // Maths
  Algebra: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <text x="3" y="20" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="#ff4d4d">x²+</text>
      <text x="3" y="30" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="#ff7675">bx=c</text>
    </svg>
  ),
  Geometry: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <polygon points="16,3 29,27 3,27" fill="none" stroke="#ff4d4d" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="16" y1="3" x2="16" y2="27" stroke="#ff7675" strokeWidth="1" opacity=".5" />
      <circle cx="16" cy="3" r="2" fill="#ff4d4d" />
      <circle cx="29" cy="27" r="2" fill="#ff4d4d" />
      <circle cx="3" cy="27" r="2" fill="#ff4d4d" />
    </svg>
  ),
  Statistics: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="4" y="20" width="5" height="8" rx="1" fill="#ff4d4d" />
      <rect x="11" y="12" width="5" height="16" rx="1" fill="#ee5253" />
      <rect x="18" y="16" width="5" height="12" rx="1" fill="#ff4d4d" opacity=".7" />
      <rect x="25" y="8" width="4" height="20" rx="1" fill="#ee5253" opacity=".7" />
    </svg>
  ),
  Calculus: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M4 16 Q8 6 16 16 Q24 26 28 16" stroke="#ff4d4d" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="13" r="1.5" fill="#ff7675" />
      <circle cx="20" cy="19" r="1.5" fill="#ee5253" />
    </svg>
  ),
  'Number Theory': ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="8" cy="8" r="4" fill="#ff4d4d" opacity=".8" />
      <circle cx="24" cy="8" r="4" fill="#ff4d4d" opacity=".6" />
      <circle cx="8" cy="24" r="4" fill="#ee5253" opacity=".6" />
      <circle cx="24" cy="24" r="4" fill="#ff7675" opacity=".6" />
    </svg>
  ),
  // Business
  Marketing: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M4 22 L28 10 L24 26 L16 20 Z" fill="none" stroke="#ff4d4d" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="8" cy="24" r="3" fill="#ff4d4d" opacity=".4" />
    </svg>
  ),
  Finance: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M4 24 L10 16 L16 19 L22 10 L28 12" stroke="#ff4d4d" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Entrepreneurship: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 4 L20 12 L29 13 L22 20 L24 29 L16 25 L8 29 L10 20 L3 13 L12 12 Z" fill="none" stroke="#ff4d4d" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  Economics: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M4 28 Q8 10 16 14 Q24 18 28 4" stroke="#ff4d4d" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  ),
  Leadership: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="8" r="4" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
      <path d="M10 28V20c0-3.3 2.7-6 6-6s6 2.7 6 6v8" fill="none" stroke="#ff4d4d" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  // Social
  History: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 4 L16 16 L22 22" stroke="#ff4d4d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="12" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
    </svg>
  ),
  Geography: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="12" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="5" ry="12" fill="none" stroke="#ff4d4d" strokeWidth="1" opacity=".6" />
    </svg>
  ),
  Psychology: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 6c-5 0-8 3-8 7 0 3 1.5 5 4 6.5V24h8v-4.5c2.5-1.5 4-3.5 4-6.5 0-4-3-7-8-7z" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
    </svg>
  ),
  Philosophy: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="10" r="5" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
      <path d="M16 15 L16 28" stroke="#ff4d4d" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  Sociology: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="7" r="3" fill="#ff4d4d" opacity=".8" />
      <circle cx="7" cy="22" r="3" fill="#ff7675" opacity=".8" />
      <circle cx="25" cy="22" r="3" fill="#ee5253" opacity=".8" />
    </svg>
  ),
  // Fun
  Movies: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="3" y="6" width="26" height="20" rx="2" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
      <polygon points="12,11 12,21 22,16" fill="#ff4d4d" />
    </svg>
  ),
  Music: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M13 24V10l14-3v14" stroke="#ff4d4d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Sports: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="12" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
    </svg>
  ),
  Gaming: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="3" y="10" width="26" height="16" rx="5" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
    </svg>
  ),
  Technology: ({ size = 32 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="3" y="5" width="26" height="17" rx="2" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
    </svg>
  ),
}

export default function SubjectIcon({ subject, size = 32 }) {
  const Icon = icons[subject]
  if (!Icon) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="4" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="16" y="21" textAnchor="middle" fontSize="14" fontWeight="bold" fill="var(--accent)">
          {subject?.[0]?.toUpperCase() || '?'}
        </text>
      </svg>
    )
  }
  return <Icon size={size} />
}