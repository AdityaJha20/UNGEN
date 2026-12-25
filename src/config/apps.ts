// Single source of truth for every application: names, window titles, sizes and where each one is listed.
export const APPS = {
  finder: { name: 'Finder', title: 'Finder — UNGEN Applications', subtitle: 'Macintosh HD / UNGEN OS' },
  about: { name: 'About UNGEN', title: 'About UNGEN Studios', subtitle: 'STUDIO://ABOUT' },
  work: { name: 'Work', title: 'Work — Selected Projects', subtitle: 'Macintosh HD / Work & Portfolio' },
  services: { name: 'Services', title: 'Services — Strategy, Production & Media', subtitle: 'Macintosh HD / Services' },
  gallery: { name: 'Gallery', title: 'Gallery — Visual Archive', subtitle: 'Macintosh HD / Gallery Archive' },
  creators: { name: 'Creators', title: 'Creators — Independent Talent Network', subtitle: 'STUDIO://CREATORS' },
  'ungen-ai': { name: 'UNGEN AI', title: 'UNGEN.AI — Creative Thinking Partner', subtitle: 'STUDIO://UNGEN-AI' },
  intelligence: { name: 'Intelligence Suite', title: 'Intelligence Suite — RI · BI · SI · CI · MI · PI', subtitle: 'STUDIO://INTELLIGENCE-SUITE' },
  media: { name: 'Media & Audio', title: 'Media — Audio, Podcast & Film', subtitle: 'STUDIO://MEDIA' },
  community: { name: 'Community', title: 'Community — People Before Platforms', subtitle: 'STUDIO://COMMUNITY' },
  ungeneration: { name: 'UNGENERATION', title: 'UNGENERATION — Experimental Culture', subtitle: 'STUDIO://UNGENERATION' },
  briefs: { name: 'Brief Board', title: 'Brief Board — Creative Opportunities', subtitle: 'Macintosh HD / Brief Board' },
  'how-it-works': { name: 'How It Works', title: 'How It Works — Operating Model', subtitle: 'STUDIO://HOW-IT-WORKS' },
  plans: { name: 'Plans', title: 'Plans — Essential, Growth & Scale', subtitle: 'STUDIO://PLANS' },
  contact: { name: 'Contact', title: 'Contact — Start a Project', subtitle: 'STUDIO://CONTACT' },
  standard: { name: 'The Standard', title: 'The Standard — Principles', subtitle: 'STUDIO://THE-STANDARD' },
  faqs: { name: 'FAQs', title: 'FAQs — Got Questions?', subtitle: 'STUDIO://FAQS' },
  login: { name: 'Login', title: 'UNGEN ID — Sign In', subtitle: 'STUDIO://LOGIN' },
  manifesto: { name: 'Manifesto', title: 'Manifesto — UNGENERATE THE EXPECTED', subtitle: 'STUDIO://MANIFESTO' },
  'gallery-archive': { name: 'Full Archive', title: 'GALLERY — UNGEN Visual Archive (Collection 001)', subtitle: 'STUDIO://GALLERY', width: 1100, fullBleed: true },
  'brief-board': { name: 'Full Brief Board', title: 'Brief Board — Active Crew & Collaborator Calls (Sample Roster)', subtitle: 'STUDIO://BRIEF-BOARD', width: 1060, fullBleed: true },
} satisfies Record<string, AppConfig>

export type AppConfig = { name: string; title: string; subtitle: string; width?: number; fullBleed?: boolean }
export type AppId = keyof typeof APPS

export const getApp = (id: AppId): AppConfig => APPS[id]
export const isAppId = (id: string | null): id is AppId => id !== null && Object.hasOwn(APPS, id)

export const WINDOW = { width: 780, x: 140, y: 46, stepX: 38, stepY: 30, cascade: 4 }

export const DOCK: AppId[] = ['finder', 'about', 'work', 'services', 'gallery', 'creators', 'ungen-ai', 'intelligence', 'media', 'community', 'contact']

/** Shown in search before anything is typed. */
export const SEARCH_SUGGESTIONS: AppId[] = [
  'finder', 'about', 'work', 'services', 'gallery', 'creators', 'ungen-ai', 'intelligence', 'media', 'community', 'ungeneration',
  'briefs', 'how-it-works', 'plans', 'contact',
]

export const FINDER_APPS: AppId[] = [...SEARCH_SUGGESTIONS, 'standard', 'faqs', 'login']

export const SIDEBAR: [AppId, string][] = [
  ['finder', 'Applications'],
  ['about', 'About UNGEN'],
  ['work', 'Work'],
  ['services', 'Services'],
  ['gallery', 'Gallery'],
  ['intelligence', 'Intelligence'],
  ['creators', 'Creators'],
  ['briefs', 'Brief Board'],
  ['contact', 'Contact'],
]

export const MENU_BAR: [AppId, string][] = [
  ['finder', 'Finder'],
  ['about', 'About Us'],
  ['work', 'Work'],
]

export const EXPLORE_MENU: [AppId, string][] = [
  ['intelligence', 'Intelligence Suite (IN DEV)'],
  ['services', 'Services'],
  ['gallery', 'Gallery Archive'],
  ['creators', 'Creators Network'],
  ['how-it-works', 'How It Works'],
  ['plans', 'Plans'],
  ['standard', 'The Standard'],
  ['faqs', 'FAQs'],
]

export const MOBILE_SHORTCUTS: [AppId, string, string][] = [
  ['about', 'About UNGEN ↗', 'bg-[#1C1C1E]/85 text-white border border-white/20'],
  ['work', 'Explore Work ↗', 'bg-[#1C1C1E]/85 text-[#D5E637] border border-white/20'],
  ['intelligence', 'Intelligence ↗', 'bg-[#0A84FF] text-white'],
]

export const SHARE_URL = 'https://ungen.studio/os'
