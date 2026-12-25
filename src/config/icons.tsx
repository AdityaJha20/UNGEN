import type { ReactNode } from 'react'

// Icon artwork exactly as exported from Stitch. Gradients are shared through <IconGradients />.
export const ICONS: Record<string, ReactNode> = {
  'finder': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-finder-r)"/>
      <path d="M17.5 4H33C30.5 18 29 29 31.5 37H24.5C25.5 46 28 54 31 60H17.5C10 60 4 54 4 46.5V17.5C4 10 10 4 17.5 4Z" fill="url(#g-finder-l)"/>
      <path d="M33 4C30.5 18 29 29 31.5 37H24.5C25.5 46 28 54 31 60" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="19" y="21" width="3.5" height="7" rx="1.75" fill="#101010"/>
      <rect x="41.5" y="21" width="3.5" height="7" rx="1.75" fill="#101010"/>
      <path d="M18 41C23 47 41 47 46 41" stroke="#101010" strokeWidth="3" strokeLinecap="round"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.45)" strokeWidth="1"/>
    </>
  ),
  'about': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-about)"/>
      <circle cx="32" cy="32" r="18" fill="url(#g-blue)"/>
      <circle cx="32" cy="22.5" r="2.8" fill="#FFFFFF"/>
      <rect x="29.5" y="28.5" width="5" height="14" rx="2.5" fill="#FFFFFF"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
    </>
  ),
  'work': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-silver)"/>
      <path d="M13 20C13 18.3 14.3 17 16 17H24.5L27.5 21H48C49.7 21 51 22.3 51 24V27H13V20Z" fill="url(#g-folder-back)"/>
      <rect x="13" y="23.5" width="38" height="23.5" rx="3.5" fill="url(#g-folder-front)"/>
      <path d="M16 24.2H48" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" strokeLinecap="round"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.65)" strokeWidth="1"/>
    </>
  ),
  'services': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-dark)"/>
      <rect x="14" y="14" width="20" height="20" rx="5" fill="#FF432E"/>
      <rect x="26" y="22" width="20" height="20" rx="5" fill="#0655FF" fillOpacity="0.92"/>
      <rect x="18" y="30" width="20" height="20" rx="5" fill="#D5E637"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.22)" strokeWidth="1"/>
    </>
  ),
  'gallery': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-about)"/>
      <rect x="28" y="12" width="8" height="16" rx="4" fill="#FF432E" opacity="0.9"/>
      <rect x="28" y="36" width="8" height="16" rx="4" fill="#0655FF" opacity="0.9"/>
      <rect x="12" y="28" width="16" height="8" rx="4" fill="#D5E637" opacity="0.95"/>
      <rect x="36" y="28" width="16" height="8" rx="4" fill="#FF43B4" opacity="0.9"/>
      <rect x="28" y="12" width="8" height="16" rx="4" transform="rotate(45 32 32)" fill="#FEBC2E" opacity="0.85"/>
      <rect x="28" y="12" width="8" height="16" rx="4" transform="rotate(135 32 32)" fill="#28C840" opacity="0.85"/>
      <rect x="28" y="12" width="8" height="16" rx="4" transform="rotate(225 32 32)" fill="#5AC8FA" opacity="0.85"/>
      <rect x="28" y="12" width="8" height="16" rx="4" transform="rotate(315 32 32)" fill="#AF52DE" opacity="0.85"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
    </>
  ),
  'creators': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-red)"/>
      <circle cx="32" cy="24" r="8.5" fill="#FFFFFF"/>
      <path d="M16 49C17.5 39 24.5 35 32 35C39.5 35 46.5 39 48 49" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="46" cy="44" r="6" fill="#D5E637"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
    </>
  ),
  'ungen-ai': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-dark)"/>
      <circle cx="32" cy="32" r="16" stroke="#D5E637" strokeWidth="3.5"/>
      <rect x="24" y="24" width="16" height="16" rx="4.5" fill="#D5E637"/>
      <circle cx="32" cy="32" r="4" fill="#141416"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(213,230,55,0.4)" strokeWidth="1"/>
    </>
  ),
  'intelligence': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-intel)"/>
      <circle cx="32" cy="32" r="16" stroke="#FF43B4" strokeWidth="2.5"/>
      <ellipse cx="32" cy="32" rx="7.5" ry="16" stroke="#D5E637" strokeWidth="2"/>
      <path d="M16 32H48" stroke="#5AC8FA" strokeWidth="2"/>
      <circle cx="32" cy="32" r="3" fill="#FFFFFF"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,67,180,0.4)" strokeWidth="1"/>
    </>
  ),
  'media': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-media)"/>
      <rect x="25" y="14" width="14" height="22" rx="7" fill="url(#g-silver)"/>
      <path d="M19 31C19 38.2 24.8 44 32 44C39.2 44 45 38.2 45 31" stroke="#FF432E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M32 44V51M25 51H39" stroke="#D5E637" strokeWidth="3" strokeLinecap="round"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    </>
  ),
  'community': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-blue)"/>
      <circle cx="24" cy="26" r="6" fill="#FFFFFF"/>
      <circle cx="40" cy="26" r="6" fill="#D5E637"/>
      <path d="M13 46C14.5 37 33.5 37 35 46" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round"/>
      <path d="M29 46C30.5 37 49.5 37 51 46" stroke="#D5E637" strokeWidth="3.2" strokeLinecap="round"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
    </>
  ),
  'ungeneration': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-lime)"/>
      <path d="M18 19H46L39 32L46 45H18L25 32L18 19Z" fill="#141416"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.45)" strokeWidth="1"/>
    </>
  ),
  'briefs': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-about)"/>
      <path d="M4 17.5C4 10 10 4 17.5 4H46.5C54 4 60 10 60 17.5V20H4V17.5Z" fill="url(#g-red)"/>
      <path d="M16 30H48M16 39H48M16 48H35" stroke="#8E8E93" strokeWidth="3" strokeLinecap="round"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
    </>
  ),
  'how-it-works': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-silver)"/>
      <path d="M20 17H44L32 32L44 47H20L32 32L20 17Z" fill="#1C1C1E"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.65)" strokeWidth="1"/>
    </>
  ),
  'plans': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-red)"/>
      <rect x="14" y="18" width="36" height="6.5" rx="3" fill="#FFFFFF"/>
      <rect x="14" y="29" width="26" height="6.5" rx="3" fill="#D5E637"/>
      <rect x="14" y="40" width="18" height="6.5" rx="3" fill="#FFFFFF" opacity="0.85"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
    </>
  ),
  'contact': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="13.5" fill="url(#g-blue)"/>
      <rect x="14" y="20" width="36" height="24" rx="4" fill="#FFFFFF"/>
      <path d="M15 21.5L32 34L49 21.5" stroke="#0655FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
    </>
  ),
}

export const IconGradients = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      {/* Turns the logo file's black background transparent; its colours stay as they are. */}
      <filter id="logo-on-glass" colorInterpolationFilters="sRGB">
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  5 5 5 0 -0.3" />
      </filter>
    <linearGradient id="g-finder-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5AC8FA"/><stop offset="100%" stopColor="#0655FF"/></linearGradient>
    <linearGradient id="g-finder-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#DCE8FF"/></linearGradient>
    <linearGradient id="g-about" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#E5E5EA"/></linearGradient>
    <linearGradient id="g-folder-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4AB8F8"/><stop offset="100%" stopColor="#0A84FF"/></linearGradient>
    <linearGradient id="g-folder-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7AD7FF"/><stop offset="40%" stopColor="#38A8FF"/><stop offset="100%" stopColor="#006EE6"/></linearGradient>
    <linearGradient id="g-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A3A3C"/><stop offset="100%" stopColor="#141416"/></linearGradient>
    <linearGradient id="g-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF6961"/><stop offset="100%" stopColor="#E02E1C"/></linearGradient>
    <linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#47A1FF"/><stop offset="100%" stopColor="#0655FF"/></linearGradient>
    <linearGradient id="g-lime" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E8F95A"/><stop offset="100%" stopColor="#BDD024"/></linearGradient>
    <linearGradient id="g-intel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#281E38"/><stop offset="100%" stopColor="#0E0B14"/></linearGradient>
    <linearGradient id="g-media" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#32181C"/><stop offset="100%" stopColor="#12090B"/></linearGradient>
    <linearGradient id="g-silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F5F5F7"/><stop offset="100%" stopColor="#C7C7CC"/></linearGradient>
  </defs>
  </svg>
)
