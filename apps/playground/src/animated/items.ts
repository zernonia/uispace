import type { SwipeDeckItem } from '@uiverse/core/swipe-deck'
import type { AppScreen } from '@uiverse/core/blocks/hero-product'
import type { ShowcaseItem } from '@uiverse/core/blocks/features-showcase'
import type { BentoCard } from '@uiverse/core/blocks/bento-product'

export const trips: SwipeDeckItem[] = [
  { id: 'kyoto', title: 'Kyoto', subtitle: 'Temples and tea houses', color: 'oklch(0.5 0.17 25)' },
  { id: 'lisbon', title: 'Lisbon', subtitle: 'Tiles, trams, pastéis', color: 'oklch(0.6 0.14 230)' },
  { id: 'marrakesh', title: 'Marrakesh', subtitle: 'Souks and riads', color: 'oklch(0.5 0.15 60)' },
  { id: 'reykjavik', title: 'Reykjavík', subtitle: 'Hot springs, long light', color: 'oklch(0.58 0.12 190)' },
  { id: 'oaxaca', title: 'Oaxaca', subtitle: 'Mole and mezcal', color: 'oklch(0.55 0.17 330)' },
]

export const describe = (e: { item: SwipeDeckItem; dir: 1 | -1 }) => `${e.dir > 0 ? 'Liked' : 'Passed on'} ${e.item.title}`

import type { LightboxItem } from '@uiverse/core/lightbox'

export const photos: LightboxItem[] = [
  { id: 'dunes', title: 'Dunes at dawn', color: 'oklch(0.72 0.13 65)' },
  { id: 'fjord', title: 'Fjord', color: 'oklch(0.55 0.1 220)' },
  { id: 'moss', title: 'Moss forest', color: 'oklch(0.58 0.12 145)' },
  { id: 'lava', title: 'Lava field', color: 'oklch(0.5 0.17 30)' },
  { id: 'glacier', title: 'Glacier', color: 'oklch(0.78 0.07 210)' },
  { id: 'lavender', title: 'Lavender rows', color: 'oklch(0.6 0.13 300)' },
]

export const SNAPS = [0, 0.4, 0.92]
export const tracks = Array.from({ length: 14 }, (_, i) => `Track ${i + 1}`)
export const snapName = (snap: number) => ['Closed', 'Half open', 'Fully open'][snap]

import type { DockItem } from '@uiverse/core/dock'

export const apps: DockItem[] = [
  { id: 'files', label: 'Files', icon: '🗂', color: 'oklch(0.5 0.15 250)' },
  { id: 'compass', label: 'Compass', icon: '🧭', color: 'oklch(0.5 0.12 200)' },
  { id: 'mail', label: 'Mail', icon: '✉', color: 'oklch(0.6 0.16 265)' },
  { id: 'music', label: 'Music', icon: '♫', color: 'oklch(0.5 0.2 15)' },
  { id: 'photos', label: 'Photos', icon: '✿', color: 'oklch(0.72 0.15 80)' },
  { id: 'settings', label: 'Settings', icon: '⚙', color: 'oklch(0.55 0.02 260)' },
]

export const money: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD' }
export const nextValue = (v: number) => Math.round((v + (Math.random() * 2400 - 600)) * 100) / 100
const messages = [
  { title: 'Event created', description: 'Friday, 10:00 — Design review' },
  { title: 'Saved', description: 'All changes are synced.' },
  { title: 'Invite sent', description: 'Ada will get an email shortly.' },
  { title: 'Copied to clipboard' },
]
let shown = 0
export const nextToast = () => messages[shown++ % messages.length]

export const words = ['uiverse', 'motion', 'any framework']
export const nextWord = (w: string) => words[(words.indexOf(w) + 1) % words.length]

export const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'activity', label: 'Activity' },
  { id: 'settings', label: 'Settings' },
  { id: 'billing', label: 'Billing' },
]
export const features = [
  { id: 'springs', title: 'Real springs', body: 'Motion keeps the velocity your hand gave it.' },
  { id: 'six', title: 'Six frameworks', body: 'One spec, idiomatic code for each.' },
  { id: 'theme', title: 'One theme', body: 'A single stylesheet styles them all.' },
  { id: 'tests', title: 'Real-mouse tests', body: 'Every gesture, every framework.' },
]
export const covers = [
  { id: 'dawn', title: 'Dawn', color: 'oklch(0.72 0.14 60)' },
  { id: 'tide', title: 'Tide', color: 'oklch(0.6 0.12 220)' },
  { id: 'fern', title: 'Fern', color: 'oklch(0.5 0.13 150)' },
  { id: 'ember', title: 'Ember', color: 'oklch(0.58 0.18 30)' },
  { id: 'dusk', title: 'Dusk', color: 'oklch(0.5 0.15 300)' },
  { id: 'frost', title: 'Frost', color: 'oklch(0.8 0.06 210)' },
  { id: 'moss', title: 'Moss', color: 'oklch(0.5 0.09 130)' },
]
export const frameworks = ['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Web Components']
export const lines = ['Motion that feels native, in every framework.', 'Write it once. Ship it six ways.']
export const nextLine = (l: string) => lines[(lines.indexOf(l) + 1) % lines.length]

export const phrases = ['Build once.', 'Ship to React, Vue and Svelte.', 'Solid, Angular, Web Components too.']
export const people = [
  { id: 'ada', name: 'Ada Lovelace', color: 'oklch(0.5 0.16 25)' },
  { id: 'alan', name: 'Alan Turing', color: 'oklch(0.6 0.13 220)' },
  { id: 'grace', name: 'Grace Hopper', color: 'oklch(0.5 0.14 150)' },
  { id: 'linus', name: 'Linus Torvalds', color: 'oklch(0.5 0.15 70)' },
  { id: 'margaret', name: 'Margaret Hamilton', color: 'oklch(0.55 0.15 300)' },
  { id: 'dennis', name: 'Dennis Ritchie', color: 'oklch(0.58 0.1 260)' },
  { id: 'barbara', name: 'Barbara Liskov', color: 'oklch(0.6 0.12 340)' },
]
export const stepsList = [
  { id: 'account', label: 'Account' },
  { id: 'profile', label: 'Profile' },
  { id: 'team', label: 'Team' },
  { id: 'done', label: 'Done' },
]
export const todos = [
  { id: 'spec', label: 'Write the spec', done: true },
  { id: 'generate', label: 'Generate six frameworks' },
  { id: 'test', label: 'Run real-mouse tests' },
  { id: 'ship', label: 'Ship it' },
]
export const tracksList = [
  { id: 'intro', label: 'Intro' },
  { id: 'motion', label: 'Motion' },
  { id: 'springs', label: 'Springs' },
  { id: 'gestures', label: 'Gestures' },
  { id: 'outro', label: 'Outro' },
]
export const projects = [
  { id: 'aurora', title: 'Aurora', meta: 'WebGL · 2026', color: 'oklch(0.6 0.16 280)' },
  { id: 'deck', title: 'Swipe deck', meta: 'Gestures · 2026', color: 'oklch(0.5 0.16 25)' },
  { id: 'globe', title: 'Globe', meta: 'WebGL · 2026', color: 'oklch(0.6 0.12 210)' },
  { id: 'dock', title: 'Dock', meta: 'Motion · 2026', color: 'oklch(0.7 0.14 80)' },
]
export const actions = [
  { id: 'note', label: 'New note', icon: '✎' },
  { id: 'photo', label: 'Photo', icon: '◉' },
  { id: 'link', label: 'Link', icon: '⌘' },
  { id: 'file', label: 'File', icon: '⎙' },
]

// UI components
export const cycle = <T,>(list: readonly T[], current: T) => list[(list.indexOf(current) + 1) % list.length]
export const alertVariants = ['default', 'info', 'success', 'warning', 'destructive'] as const
export const badgeVariants = ['default', 'solid', 'outline', 'success', 'warning', 'destructive'] as const
export const statuses = ['online', 'degraded', 'offline', 'maintenance'] as const
export const crumbs = [
  { id: 'home', label: 'Home', href: '#' },
  { id: 'docs', label: 'Docs', href: '#' },
  { id: 'components', label: 'Components', href: '#' },
  { id: 'data', label: 'Data display', href: '#' },
  { id: 'table', label: 'Data table' },
]
export const selectOptions = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
  { value: 'angular', label: 'Angular' },
  { value: 'web', label: 'Web Components' },
]
export const tableColumns = [
  { key: 'name', label: 'Component', sortable: true },
  { key: 'kind', label: 'Kind', sortable: true },
  { key: 'size', label: 'Size (kB)', sortable: true, align: 'end' as const },
]
export const tableRows = [
  { id: 'deck', name: 'Swipe deck', kind: 'Gesture', size: 4.2 },
  { id: 'aurora', name: 'Aurora', kind: 'WebGL', size: 6.8 },
  { id: 'dock', name: 'Dock', kind: 'Motion', size: 2.1 },
  { id: 'table', name: 'Data table', kind: 'Data', size: 3.4 },
  { id: 'globe', name: 'Globe', kind: 'WebGL', size: 7.5 },
]
export const menuItems = [
  { id: 'back', label: 'Back', shortcut: '⌘[' },
  { id: 'reload', label: 'Reload', shortcut: '⌘R' },
  { id: 'sep-1', separator: true },
  { id: 'copy', label: 'Copy link', shortcut: '⌘C' },
  { id: 'inspect', label: 'Inspect', shortcut: '⌥⌘I' },
  { id: 'sep-2', separator: true },
  { id: 'delete', label: 'Delete', danger: true },
]
export const hoursAgo = (h: number) => Date.now() - h * 36e5

// UI components, batch 2
export const alignOptions = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
  { value: 'justify', label: 'Justify' },
]
export const fileNodes = [
  { id: 'src', name: 'src', children: [
    { id: 'components', name: 'components', children: [
      { id: 'button', name: 'button.tsx' },
      { id: 'dialog', name: 'dialog.tsx' },
      { id: 'deck', name: 'swipe-deck.tsx' },
    ] },
    { id: 'main', name: 'main.ts' },
    { id: 'styles', name: 'styles.css' },
  ] },
  { id: 'public', name: 'public', children: [{ id: 'favicon', name: 'favicon.svg' }] },
  { id: 'pkg', name: 'package.json' },
  { id: 'readme', name: 'README.md' },
]
export const kanbanColumns = [
  { id: 'todo', title: 'To do', cards: [
    { id: 'k1', title: 'Write the spec', tag: 'core' },
    { id: 'k2', title: 'Theme tokens', tag: 'design' },
  ] },
  { id: 'doing', title: 'In progress', cards: [
    { id: 'k3', title: 'Kanban drag', tag: 'motion' },
    { id: 'k4', title: 'Angular adapter', tag: 'adapter' },
  ] },
  { id: 'done', title: 'Done', cards: [{ id: 'k5', title: 'Ship v1', tag: 'launch' }] },
]
export const tourSteps = [
  { id: 'search', target: '.tour-demo-search', title: 'Search anything', body: 'Find components, docs and settings from one box.' },
  { id: 'new', target: '.tour-demo-new', title: 'Create', body: 'Start a new project from a template.' },
  { id: 'profile', target: '.tour-demo-avatar', title: 'Your account', body: 'Billing, team and preferences live here.' },
]
export const tocItems = [
  { id: 'toc-intro', label: 'Introduction' },
  { id: 'toc-install', label: 'Installation' },
  { id: 'toc-usage', label: 'Usage', depth: 1 },
  { id: 'toc-theming', label: 'Theming', depth: 1 },
  { id: 'toc-faq', label: 'FAQ' },
]
export const codeSample = `import { SwipeDeck } from '@uiverse/react/swipe-deck'
import { trips } from './data'

export function Trips() {
  return (
    <SwipeDeck
      items={trips}
      onSwipe={(e) => console.log(e.direction)}
    />
  )
}`
export const terminalLines = [
  { id: 't1', kind: 'command' as const, text: 'pnpm add @uiverse/core @uiverse/theme' },
  { id: 't2', kind: 'output' as const, text: 'Packages: +3' },
  { id: 't3', kind: 'output' as const, text: 'Progress: resolved 42, reused 42, downloaded 0, added 3' },
  { id: 't4', kind: 'success' as const, text: '✓ Done in 1.2s' },
  { id: 't5', kind: 'command' as const, text: 'pnpm dev' },
  { id: 't6', kind: 'success' as const, text: '➜ Local: http://localhost:5173/' },
]
export const chatMessages = [
  { id: 'm1', from: 'them' as const, text: 'Did the Angular build pass?', time: '9:41' },
  { id: 'm2', from: 'me' as const, text: 'Yes, all six frameworks green.', time: '9:42' },
  { id: 'm3', from: 'me' as const, text: 'Shipping the kanban next 🚀', time: '9:42' },
]
export const addReply = <T extends { id: string }>(list: T[]) =>
  [...list, { id: `m${list.length + 1}`, from: list.length % 2 ? 'them' : 'me', text: list.length % 2 ? 'Nice, the springs feel great.' : 'Thanks! Next up: the tour.', time: '9:43' }] as T[]
export const limelightItems = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'search', label: 'Search', icon: '⌕' },
  { id: 'likes', label: 'Likes', icon: '♡' },
  { id: 'profile', label: 'Profile', icon: '◯' },
]
export const tooltipPeople = [
  { id: 'p1', name: 'Zernonia', role: 'Creator', initials: 'ZN', color: 'oklch(0.5 0.17 290)' },
  { id: 'p2', name: 'Ava Lim', role: 'Design', initials: 'AL', color: 'oklch(0.5 0.16 25)' },
  { id: 'p3', name: 'Kai Chen', role: 'Engineering', initials: 'KC', color: 'oklch(0.5 0.13 200)' },
  { id: 'p4', name: 'Mia Tan', role: 'Product', initials: 'MT', color: 'oklch(0.5 0.14 140)' },
]
export const pinItems = [
  { id: 'p-a', title: 'Launch checklist', meta: 'Edited 2h ago', pinned: true },
  { id: 'p-b', title: 'Pricing page copy', meta: 'Edited yesterday' },
  { id: 'p-c', title: 'Spring tokens', meta: 'Edited 3 days ago' },
  { id: 'p-d', title: 'Angular notes', meta: 'Edited last week' },
]
export const dataEntries = [
  { id: 'd1', label: 'Status', value: 'Active' },
  { id: 'd2', label: 'Plan', value: 'Pro · lifetime' },
  { id: 'd3', label: 'License key', value: 'UV-7Q2K-91XP', copyable: true },
  { id: 'd4', label: 'Frameworks', value: '6' },
]
export const zoomImage = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c6cf2"/><stop offset=".55" stop-color="#e86bd2"/><stop offset="1" stop-color="#f6b45a"/></linearGradient><pattern id="g" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.2" fill="rgba(255,255,255,.35)"/></pattern></defs><rect width="400" height="260" fill="url(#a)"/><rect width="400" height="260" fill="url(#g)"/><circle cx="300" cy="80" r="44" fill="rgba(255,255,255,.85)"/><path d="M0 210 Q100 150 200 200 T400 180 V260 H0Z" fill="rgba(20,15,40,.55)"/><text x="24" y="60" font-family="sans-serif" font-size="30" font-weight="700" fill="#fff">uiverse</text><text x="24" y="84" font-family="sans-serif" font-size="11" fill="rgba(255,255,255,.85)">hover to magnify the fine print</text></svg>`)

// ---------------------------------------------------------------- batch 3
// A short, soft chord as a WAV made on the fly (no audio file to ship).
function tone() {
  const rate = 8000, secs = 6, n = rate * secs
  const buf = new ArrayBuffer(44 + n)
  const v = new DataView(buf)
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); str(36, 'data'); v.setUint32(40, n, true)
  const notes = [[220, 277.18, 329.63], [196, 246.94, 293.66], [174.61, 220, 261.63], [196, 246.94, 329.63]]
  for (let i = 0; i < n; i++) {
    const t = i / rate
    const chord = notes[Math.floor(t / 1.5) % notes.length]
    const env = Math.min(1, (t % 1.5) * 8) * Math.exp(-(t % 1.5) * 1.2)
    const s = chord.reduce((a, f) => a + Math.sin(2 * Math.PI * f * t), 0) / 3
    v.setUint8(44 + i, 128 + Math.round(s * env * 70))
  }
  return typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })) : ''
}
export const demoTone = tone()
export const monthly = [
  { label: 'Jan', value: 186 }, { label: 'Feb', value: 305 }, { label: 'Mar', value: 237 }, { label: 'Apr', value: 173 },
  { label: 'May', value: 209 }, { label: 'Jun', value: 264 }, { label: 'Jul', value: 318 },
]
export const visitors = [
  { label: 'Mon', value: 1240 }, { label: 'Tue', value: 1810 }, { label: 'Wed', value: 1530 }, { label: 'Thu', value: 2240 },
  { label: 'Fri', value: 1960 }, { label: 'Sat', value: 2710 }, { label: 'Sun', value: 2380 },
]
export const shuffle = <T extends { value: number }>(data: T[]) => data.map((d) => ({ ...d, value: Math.round(d.value * (0.45 + Math.random() * 0.9)) }))
export const traffic = [
  { label: 'Search', value: 4820 }, { label: 'Direct', value: 2310 }, { label: 'Social', value: 1640 }, { label: 'Referral', value: 870 },
]
export const beamFrom = [{ id: 'react', label: 'React', icon: 'R' }, { id: 'vue', label: 'Vue', icon: 'V' }, { id: 'svelte', label: 'Svelte', icon: 'S' }]
export const beamTo = [{ id: 'solid', label: 'Solid', icon: 'S' }, { id: 'angular', label: 'Angular', icon: 'A' }, { id: 'web', label: 'Web', icon: 'W' }]
export const sidebarGroups = [
  { id: 'main', label: 'Workspace', items: [
    { id: 'home', label: 'Home', icon: '⌂' },
    { id: 'inbox', label: 'Inbox', icon: '✉', badge: '4' },
    { id: 'projects', label: 'Projects', icon: '▤', children: [{ id: 'p-site', label: 'Website' }, { id: 'p-app', label: 'Mobile app' }, { id: 'p-brand', label: 'Brand' }] },
  ] },
  { id: 'more', label: 'Account', items: [
    { id: 'billing', label: 'Billing', icon: '◈' },
    { id: 'settings', label: 'Settings', icon: '⚙' },
  ] },
]
export const promptModels = [{ id: 'opus', label: 'Opus' }, { id: 'sonnet', label: 'Sonnet' }, { id: 'haiku', label: 'Haiku' }]
export const thought = 'The reader wants one component that works in six frameworks. The behaviour should live in a framework-free controller, and each adapter should only mount it. Springs come from anime.js, so the motion feels the same everywhere.'
export const sourceLinks = [
  { title: 'UI SDK: components for every framework', url: 'https://ui-sdk.dev' },
  { title: 'anime.js documentation', url: 'https://animejs.com/documentation' },
  { title: 'WAI-ARIA Authoring Practices', url: 'https://www.w3.org/WAI/ARIA/apg/' },
  { title: 'MDN: prefers-reduced-motion', url: 'https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion' },
]

// ---------------------------------------------------------------- blocks
export const heroPoints = ['Six frameworks from one spec', 'Springs and gestures built in', 'Accessible by default']
export const featureList = [
  { id: 'f1', icon: '◆', title: 'One core', text: 'Behaviour lives in a framework-free controller, so every adapter behaves the same.' },
  { id: 'f2', icon: '∿', title: 'Real springs', text: 'Release velocity carries into anime.js springs, so motion lands where your hand sends it.' },
  { id: 'f3', icon: '⌨', title: 'Keyboard first', text: 'Every gesture has a keyboard path, and focus always lands somewhere sensible.' },
  { id: 'f4', icon: '◐', title: 'Themeable', text: 'Parts carry data-slots and states, and the theme sits in cascade layers.' },
  { id: 'f5', icon: '☾', title: 'Reduced motion', text: 'Spring tokens drop to zero and animations settle at once when people ask.' },
  { id: 'f6', icon: '⧉', title: 'Copy and own', text: 'Each component is a file you copy into your app and change as you like.' },
]
export const bentoTiles = [
  { id: 'b1', size: 'wide', stat: '174', title: 'Components', text: 'UI, motion, WebGL and Three.js, all in one library.' },
  { id: 'b2', size: 'tall', stat: '6', title: 'Frameworks', text: 'React, Vue, Svelte, Solid, Angular and Web Components.' },
  { id: 'b3', title: 'Springs', text: 'Physics-based motion from anime.js.' },
  { id: 'b4', title: 'Gestures', text: 'Drag, flick and rubber-band from UI SDK.' },
  { id: 'b5', size: 'wide', stat: '0 ms', title: 'Reduced motion', text: 'Every spring token respects the reader’s setting.' },
]
export const plans = [
  { id: 'free', name: 'Starter', monthly: 0, yearly: 0, blurb: 'For side projects.', features: ['All open components', 'Six frameworks', 'Community support'], cta: 'Start free' },
  { id: 'pro', name: 'Pro', monthly: 19, yearly: 182, blurb: 'For products in production.', features: ['Everything in Starter', '50 WebGL scenes', 'Blocks and templates', 'Priority email'], featured: true, cta: 'Get Pro' },
  { id: 'team', name: 'Team', monthly: 49, yearly: 470, blurb: 'For teams shipping together.', features: ['Everything in Pro', '10 seats', 'Private Figma kit', 'Shared licence'], cta: 'Contact sales' },
]
export const comparePlans = ['Starter', 'Pro', 'Team']
export const compareRows = [
  { feature: 'Open components', values: [true, true, true] },
  { feature: 'WebGL & Three.js scenes', values: [false, true, true] },
  { feature: 'Blocks', values: ['8', 'All', 'All'] },
  { feature: 'Seats', values: ['1', '1', '10'] },
  { feature: 'Figma kit', values: [false, false, true] },
  { feature: 'Support', values: ['Community', 'Email', 'Priority'] },
]
export const testimonials = [
  { id: 't1', quote: 'We replaced three animation libraries with one. The swipe deck alone saved us a week.', name: 'Maya Chen', role: 'Design engineer, Linear-ish' },
  { id: 't2', quote: 'The same component in our Vue app and our React app. It even feels the same.', name: 'Jonas Weber', role: 'Frontend lead, Northwind' },
  { id: 't3', quote: 'Keyboard support on every gesture. Our accessibility audit had nothing to say.', name: 'Priya Nair', role: 'Staff engineer, Lumen' },
  { id: 't4', quote: 'Copying a file instead of installing a black box is exactly what we wanted.', name: 'Tom Hardy', role: 'Founder, Shiplog' },
  { id: 't5', quote: 'The WebGL scenes made our landing page. People ask how we built it.', name: 'Aiko Tanaka', role: 'Indie hacker' },
  { id: 't6', quote: 'Springs that respect reduced motion out of the box. Thank you.', name: 'Sam Ortiz', role: 'Product designer, Kite' },
]
export const faqs = [
  { id: 'q1', question: 'Which frameworks are supported?', answer: 'React, Vue, Svelte, Solid, Angular and plain Web Components. Each component is generated for all six from one spec.' },
  { id: 'q2', question: 'Do I install a package or copy files?', answer: 'Both: install the small core and theme once, then copy the components you use into your app and change them freely.' },
  { id: 'q3', question: 'What does Pro add?', answer: 'Every WebGL and Three.js scene, with lifetime updates, for one payment.' },
  { id: 'q4', question: 'Can I use it in client work?', answer: 'Yes. The open components are MIT, and Pro may be used in unlimited projects for you or your clients.' },
]
export const navLinks = [{ id: 'product', label: 'Product' }, { id: 'pricing', label: 'Pricing' }, { id: 'docs', label: 'Docs' }, { id: 'blog', label: 'Blog' }]
export const footerColumns = [
  { id: 'product', title: 'Product', links: ['Components', 'Blocks', 'Pro', 'Changelog'] },
  { id: 'resources', title: 'Resources', links: ['Docs', 'Installation', 'Examples', 'llms.txt'] },
  { id: 'company', title: 'Company', links: ['About', 'Blog', 'Contact', 'Licence'] },
]
export const logoNames = ['Northwind', 'Lumen', 'Kite', 'Orbit', 'Paperplane', 'Quanta', 'Hexa', 'Driftwood', 'Solace', 'Vela', 'Monarch', 'Arcadia']
export const statList = [
  { id: 's1', value: 174, label: 'Components', suffix: '+' },
  { id: 's2', value: 6, label: 'Frameworks' },
  { id: 's3', value: 98, label: 'Lighthouse score', suffix: '%' },
  { id: 's4', value: 2.4, label: 'KB core per component', decimals: 1 },
]
export const teamMembers = [
  { id: 'm1', name: 'Zernonia', role: 'Founder', bio: 'Built Reka UI and shadcn-vue; now making motion feel native everywhere.' },
  { id: 'm2', name: 'Ava Lim', role: 'Design', bio: 'Draws the parts, then argues with the springs until they feel right.' },
  { id: 'm3', name: 'Kenji Chua', role: 'Engineering', bio: 'Owns the generator that turns one spec into six frameworks.' },
  { id: 'm4', name: 'Mia Tan', role: 'Developer relations', bio: 'Writes the docs and the demos, and answers every question.' },
]
export const contactDetails = [
  { id: 'c1', label: 'Email', value: 'hello@uiverse.dev' },
  { id: 'c2', label: 'Office', value: 'Kuala Lumpur, Malaysia' },
  { id: 'c3', label: 'Hours', value: 'Mon–Fri, 9:00–18:00 MYT' },
]
export const loginProviders = ['GitHub', 'Google']

// Blocks, batch 2
export const heroWords = ['move', 'feel alive', 'respond', 'delight']
export const featureTabs = [
  { id: 'gestures', icon: '✋', title: 'Gestures', text: 'Drag, swipe and pinch with velocity.', points: ['Pointer, touch and pen in one model', 'Release velocity carried into springs', 'Rubber-banding past the edges'] },
  { id: 'springs', icon: '∿', title: 'Springs', text: 'Motion that settles like a real object.', points: ['Bouncy, snappy and smooth presets', 'Interruptible at any frame', 'Zero duration under reduced motion'] },
  { id: 'layout', icon: '⧉', title: 'Layout', text: 'Lists that reflow without jumping.', points: ['FLIP transitions for reorders', 'Shared elements across views', 'Height that eases open'] },
  { id: 'a11y', icon: '◎', title: 'Accessible', text: 'Keyboard and screen readers first.', points: ['Every gesture has a key', 'Focus never gets lost', 'WCAG 2.2 AA in both themes'] },
]
export const howSteps = [
  { id: 's1', title: 'Install', text: 'Add the core and the adapter for your framework with one command.' },
  { id: 's2', title: 'Copy a component', text: 'Pull the file into your app. It is yours to change, with the behaviour in the core.' },
  { id: 's3', title: 'Ship', text: 'Theme it with CSS variables and ship. Updates to the core never touch your copy.' },
]
export const featureRows = [
  { id: 'r1', eyebrow: 'Performance', title: 'Sixty frames, even on cheap phones', text: 'Animations run on transforms and opacity, and nothing measures layout mid-frame.', points: ['No layout thrash', 'Springs computed once per frame'], bars: [30, 42, 38, 55, 61, 78, 90] },
  { id: 'r2', eyebrow: 'Adoption', title: 'Teams move faster after week one', text: 'Shared components mean designers and engineers argue about the product, not the button.', points: ['One source of truth', 'Docs for every part'], bars: [12, 20, 34, 41, 63, 70, 88] },
  { id: 'r3', eyebrow: 'Size', title: 'Only what you import', text: 'Each component is its own entry, so a page with a button never ships the carousel.', points: ['Tree-shaken by default', 'No runtime CSS-in-JS'], bars: [90, 74, 60, 52, 40, 33, 25] },
]
export const statCards = [
  { id: 'c1', label: 'Monthly downloads', value: 182400, suffix: '', delta: 12.4, trend: [40, 44, 43, 52, 58, 61, 70, 76] },
  { id: 'c2', label: 'Active projects', value: 3120, delta: 8.1, trend: [20, 22, 25, 24, 30, 33, 35, 39] },
  { id: 'c3', label: 'Median bundle', value: 4.2, suffix: ' kB', decimals: 1, delta: -6.5, trend: [60, 58, 55, 54, 50, 49, 47, 45] },
  { id: 'c4', label: 'Issues closed', value: 98, suffix: '%', delta: 2.3, trend: [80, 85, 84, 90, 92, 95, 96, 98] },
]
export const reviews = [
  { id: 'v1', quote: 'We replaced three animation libraries with one core and our bundle shrank by a third.', name: 'Maya Chen', role: 'Staff engineer, Northwind', rating: 5 },
  { id: 'v2', quote: 'The drag-to-dismiss sheet feels exactly like iOS. Our users noticed before we told them.', name: 'Tomás Rivera', role: 'Mobile lead, Fieldnote', rating: 5 },
  { id: 'v3', quote: 'Docs are excellent. Every part has its data attributes listed, so theming took an afternoon.', name: 'Aisha Bello', role: 'Design engineer', rating: 5 },
  { id: 'v4', quote: 'Same component in our Vue admin and our React marketing site. That alone paid for Pro.', name: 'Jonas Weber', role: 'CTO, Kettle', rating: 4 },
  { id: 'v5', quote: 'Reduced motion is handled everywhere without us thinking about it.', name: 'Priya Nair', role: 'Accessibility lead', rating: 5 },
  { id: 'v6', quote: 'Copy-and-own is the right model. We changed the markup and kept the behaviour.', name: 'Leo Martin', role: 'Frontend developer', rating: 4 },
  { id: 'v7', quote: 'The WebGL scenes look like we hired a studio. Setup took ten minutes.', name: 'Hana Sato', role: 'Founder, Lumen', rating: 5 },
  { id: 'v8', quote: 'Keyboard support on the kanban board is better than in the tools we pay for.', name: 'Sam Okafor', role: 'Product engineer', rating: 5 },
  { id: 'v9', quote: 'Our Angular team finally gets the nice components too.', name: 'Elena Rossi', role: 'Engineering manager', rating: 4 },
]
export const priceStops = [
  { value: 1000, price: 0 }, { value: 10000, price: 19 }, { value: 50000, price: 49 }, { value: 100000, price: 89 },
  { value: 250000, price: 179 }, { value: 500000, price: 299 }, { value: 1000000, price: 499 },
]
export const sliderFeatures = ['Every component and block', 'Unlimited projects', 'Email support', 'Cancel any time']
export const posts = [
  { id: 'p1', title: 'Why release velocity matters', excerpt: 'A drag that ends with a fling should keep moving. Here is how we carry velocity into springs.', category: 'Motion', date: '2026-11-28', minutes: 6, author: 'Maya Chen', hue: 265 },
  { id: 'p2', title: 'One core, six frameworks', excerpt: 'How a framework-free controller keeps React, Vue and Angular behaving exactly the same.', category: 'Engineering', date: '2026-11-19', minutes: 9, author: 'Jonas Weber', hue: 200 },
  { id: 'p3', title: 'Designing for reduced motion', excerpt: 'Turning animation off is not enough. What to show instead, and when to keep a fade.', category: 'Accessibility', date: '2026-11-10', minutes: 5, author: 'Priya Nair', hue: 150 },
  { id: 'p4', title: 'Rubber-banding, explained', excerpt: 'The maths behind the stretch you feel at the end of a list, and how to tune it.', category: 'Motion', date: '2026-10-30', minutes: 7, author: 'Tomás Rivera', hue: 25 },
  { id: 'p5', title: 'Shipping WebGL without the weight', excerpt: 'Lazy scenes, shared contexts and a fallback that still looks good.', category: 'Engineering', date: '2026-10-21', minutes: 8, author: 'Hana Sato', hue: 320 },
  { id: 'p6', title: 'Focus rings people like', excerpt: 'A ring that snaps in, an inset for rows and a halo for fields.', category: 'Accessibility', date: '2026-10-12', minutes: 4, author: 'Aisha Bello', hue: 90 },
]
export const releases = [
  { id: 'v14', version: 'v1.4', date: '2026-12-08', title: 'Twenty new blocks', tag: 'new', changes: ['Pricing slider, cookie notice and sign-up steps', 'Blog, changelog and integrations sections', 'A 404 page that follows the pointer'] },
  { id: 'v13', version: 'v1.3', date: '2026-12-01', title: 'Focus and motion system', tag: 'improved', changes: ['coss-style focus rings everywhere', 'Tabs indicator glides between tabs', 'Drawers and toasts enter from their edge'] },
  { id: 'v12', version: 'v1.2', date: '2026-11-22', title: 'Contrast fixes', tag: 'fixed', changes: ['Borders and tracks at 3:1', 'Dark primary buttons use dark text'] },
  { id: 'v11', version: 'v1.1', date: '2026-11-12', title: 'Charts and AI components', tag: 'new', changes: ['Bar, line and donut charts', 'Prompt input, reasoning and sources'] },
  { id: 'v10', version: 'v1.0', date: '2026-11-01', title: 'First stable release', tag: 'new', changes: ['Six frameworks from one spec', 'Ninety components and sixteen blocks'] },
]
export const integrations = [
  { id: 'slack', name: 'Slack', category: 'Messaging', text: 'Post updates to a channel when something ships.', connected: true, hue: 330 },
  { id: 'github', name: 'GitHub', category: 'Developer', text: 'Link pull requests and preview every branch.', hue: 260 },
  { id: 'linear', name: 'Linear', category: 'Developer', text: 'Turn feedback into issues in one click.', hue: 235 },
  { id: 'figma', name: 'Figma', category: 'Design', text: 'Sync tokens and components both ways.', hue: 15 },
  { id: 'notion', name: 'Notion', category: 'Docs', text: 'Embed live components in your docs.', hue: 40 },
  { id: 'stripe', name: 'Stripe', category: 'Payments', text: 'Show plans and prices straight from Stripe.', hue: 250 },
  { id: 'vercel', name: 'Vercel', category: 'Developer', text: 'Deploy previews for every component change.', hue: 190 },
  { id: 'discord', name: 'Discord', category: 'Messaging', text: 'Share releases with your community.', hue: 245 },
]
export const lostLinks = [
  { id: 'home', label: 'Home', text: 'Start from the top.' },
  { id: 'components', label: 'Components', text: 'Browse every component.' },
  { id: 'blocks', label: 'Blocks', text: 'Whole page sections.' },
  { id: 'docs', label: 'Docs', text: 'Install and theming.' },
]
export const signupRoles = ['Engineer', 'Designer', 'Founder', 'Other']
export const signupPlans = [
  { id: 'free', name: 'Starter', price: 'Free', text: 'Every open component.' },
  { id: 'pro', name: 'Pro', price: '$19 / mo', text: 'WebGL scenes and every block.' },
  { id: 'team', name: 'Team', price: '$49 / mo', text: 'Ten seats and a shared licence.' },
]
export const cookieKinds = [
  { id: 'necessary', label: 'Necessary', text: 'Sign-in and security. Always on.', required: true },
  { id: 'analytics', label: 'Analytics', text: 'Anonymous counts of what people use.', on: true },
  { id: 'marketing', label: 'Marketing', text: 'Measures which campaigns bring people here.' },
]

// Charts
export const trafficSeries = [{ id: 'organic', label: 'Organic' }, { id: 'paid', label: 'Paid' }, { id: 'referral', label: 'Referral' }]
export const trafficRows = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, i) => ({
  label,
  values: { organic: Math.round(1800 + i * 210 + Math.sin(i * 1.3) * 380), paid: Math.round(900 + Math.cos(i * 0.9) * 260 + i * 40), referral: Math.round(420 + Math.sin(i * 0.7 + 1) * 160 + i * 25) },
}))
export const shuffleRows = <T extends { values: Record<string, number> }>(rows: T[]) => rows.map((r) => ({ ...r, values: Object.fromEntries(Object.entries(r.values).map(([k, v]) => [k, Math.max(0, Math.round(v * (0.55 + Math.random() * 0.9)))])) }))
export const revenueSeries = [{ id: 'subscriptions', label: 'Subscriptions' }, { id: 'services', label: 'Services' }, { id: 'marketplace', label: 'Marketplace' }]
export const revenueRows = [
  { label: 'Q1', values: { subscriptions: 42, services: 18, marketplace: 9 } },
  { label: 'Q2', values: { subscriptions: 51, services: 21, marketplace: 14 } },
  { label: 'Q3', values: { subscriptions: 58, services: 17, marketplace: 19 } },
  { label: 'Q4', values: { subscriptions: 67, services: 24, marketplace: 23 } },
  { label: 'Q5', values: { subscriptions: 74, services: 22, marketplace: 28 } },
]
export const skillSeries = [{ id: 'you', label: 'This team' }, { id: 'avg', label: 'Industry' }]
export const skillRows = [
  { label: 'Speed', values: { you: 86, avg: 62 } },
  { label: 'Quality', values: { you: 74, avg: 70 } },
  { label: 'Design', values: { you: 92, avg: 58 } },
  { label: 'Testing', values: { you: 61, avg: 66 } },
  { label: 'Docs', values: { you: 78, avg: 49 } },
  { label: 'Support', values: { you: 69, avg: 72 } },
]
export const goals = [
  { label: 'Revenue', value: 82, max: 100 },
  { label: 'New users', value: 64, max: 100 },
  { label: 'Retention', value: 91, max: 100 },
  { label: 'NPS', value: 47, max: 100 },
]
export const shuffleGoals = <T extends { value: number }>(d: T[]) => d.map((g) => ({ ...g, value: Math.round(20 + Math.random() * 80) }))
export const gaugeZones = [{ to: 40, tone: 'bad' as const }, { to: 70, tone: 'warn' as const }, { to: 100, tone: 'good' as const }]
export const nextScore = (v: number) => Math.round(Math.max(5, Math.min(98, v + (Math.random() - 0.5) * 70)))
export const browsers = [
  { label: 'Chrome', value: 6420 }, { label: 'Safari', value: 2980 }, { label: 'Firefox', value: 1150 }, { label: 'Edge', value: 860 }, { label: 'Other', value: 410 },
]
export const dealSeries = [{ id: 'won', label: 'Won' }, { id: 'lost', label: 'Lost' }]
export const dealPoints = Array.from({ length: 28 }, (_, i) => {
  const won = i % 3 !== 0
  return { id: `d${i}`, series: won ? 'won' : 'lost', x: Math.round(8 + ((i * 37) % 80) + (won ? 0 : 12)), y: Math.round(12 + ((i * 53) % 140) * (won ? 1 : 0.6)), size: 1 + ((i * 7) % 5), label: `Deal ${i + 1}` }
})
export const jiggle = <T extends { x: number; y: number }>(pts: T[]) => pts.map((p) => ({ ...p, x: Math.max(1, Math.round(p.x + (Math.random() - 0.5) * 30)), y: Math.max(1, Math.round(p.y + (Math.random() - 0.5) * 50)) }))
// Half a year of daily activity ending on a fixed day, so the demo is the same every time.
export const activity = Array.from({ length: 26 * 7 }, (_, i) => {
  const t = Date.UTC(2026, 11, 6) - (26 * 7 - 1 - i) * 864e5
  const day = new Date(t).getUTCDay()
  const wave = Math.sin(i / 9) + Math.sin(i / 3.7) * 0.6
  const value = day === 0 || day === 6 ? Math.max(0, Math.round(wave * 2)) : Math.max(0, Math.round(4 + wave * 4 + ((i * 13) % 5)))
  return { date: new Date(t).toISOString().slice(0, 10), value }
})
export const signupFunnel = [
  { label: 'Visited', value: 24800 }, { label: 'Viewed pricing', value: 9120 }, { label: 'Started trial', value: 3460 }, { label: 'Activated', value: 1980 }, { label: 'Paid', value: 742 },
]
export const shuffleFunnel = <T extends { value: number }>(d: T[]) => {
  let v = d[0]?.value ?? 1000
  return d.map((s, i) => ({ ...s, value: i ? (v = Math.round(v * (0.3 + Math.random() * 0.55))) : v }))
}
export const topPages = [
  { label: '/', value: 18420, detail: 'Home' }, { label: '/pricing', value: 7210, detail: 'Pricing' }, { label: '/c/pricing-slider', value: 5130 },
  { label: '/blocks', value: 4380 }, { label: '/docs/installation', value: 3290 }, { label: '/c/swipe-deck', value: 2160 }, { label: '/blog/springs', value: 1240 }, { label: '/changelog', value: 860 },
]
export const sparkSets = [[12, 14, 13, 17, 16, 19, 22, 21, 25, 28], [40, 38, 41, 36, 33, 35, 30, 28, 29, 24], [20, 21, 19, 22, 20, 21, 22, 20]]

// Dashboard blocks
export const kpis = [
  { id: 'mrr', label: 'Monthly recurring revenue', value: 48210, prefix: '$', delta: 12.4, trend: [31, 33, 34, 36, 38, 41, 43, 44, 46, 48] },
  { id: 'users', label: 'Active users', value: 12840, delta: 8.1, trend: [80, 82, 85, 84, 90, 94, 96, 101, 104, 108] },
  { id: 'churn', label: 'Churn', value: 2.4, suffix: '%', decimals: 1, delta: -0.6, trend: [3.4, 3.2, 3.3, 3.0, 2.9, 2.8, 2.7, 2.6, 2.5, 2.4], better: 'down' },
  { id: 'nps', label: 'NPS', value: 61, delta: 4, trend: [52, 54, 53, 55, 57, 56, 58, 59, 60, 61] },
]
export const revenueStreams = [{ id: 'subscriptions', label: 'Subscriptions' }, { id: 'services', label: 'Services' }, { id: 'marketplace', label: 'Marketplace' }]
export const streamRows = (labels: string[], scale: number) => labels.map((label, i) => ({ label, values: { subscriptions: Math.round(scale * (40 + i * 3 + Math.sin(i) * 6)), services: Math.round(scale * (14 + Math.cos(i * 0.8) * 4)), marketplace: Math.round(scale * (8 + i * 1.2 + Math.sin(i * 1.7) * 3)) } }))
export const revenueRanges = [
  { id: '7d', label: '7D', total: 38420, delta: 4.2, rows: streamRows(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], 70), breakdown: [{ label: 'Subscriptions', value: 26400 }, { label: 'Services', value: 7310 }, { label: 'Marketplace', value: 4710 }] },
  { id: '30d', label: '30D', total: 162880, delta: 9.8, rows: streamRows(['1', '5', '10', '15', '20', '25', '30'], 290), breakdown: [{ label: 'Subscriptions', value: 109300 }, { label: 'Services', value: 31200 }, { label: 'Marketplace', value: 22380 }] },
  { id: '12m', label: '12M', total: 1824000, delta: 21.5, rows: streamRows(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], 2600), breakdown: [{ label: 'Subscriptions', value: 1190000 }, { label: 'Services', value: 352000 }, { label: 'Marketplace', value: 282000 }] },
]
export const deviceSeries = [{ id: 'desktop', label: 'Desktop' }, { id: 'mobile', label: 'Mobile' }]
export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({ label, values: { desktop: Math.round(3200 + Math.sin(i * 0.9) * 700 - (i > 4 ? 1400 : 0)), mobile: Math.round(2100 + Math.cos(i * 0.7) * 500 + (i > 4 ? 600 : 0)) } }))
export const trafficLists = [
  { id: 'pages', label: 'Pages', items: [{ label: '/', value: 18420 }, { label: '/pricing', value: 7210 }, { label: '/blocks', value: 5130 }, { label: '/c/pricing-slider', value: 4380 }, { label: '/docs/installation', value: 3290 }, { label: '/blog/springs', value: 2160 }, { label: '/changelog', value: 860 }] },
  { id: 'sources', label: 'Sources', items: [{ label: 'Google', value: 21300 }, { label: 'Direct', value: 9800 }, { label: 'X', value: 4120 }, { label: 'GitHub', value: 3650 }, { label: 'Hacker News', value: 2210 }, { label: 'Newsletter', value: 1180 }] },
  { id: 'countries', label: 'Countries', items: [{ label: 'United States', value: 14200 }, { label: 'Germany', value: 5100 }, { label: 'India', value: 4800 }, { label: 'United Kingdom', value: 3900 }, { label: 'Malaysia', value: 2650 }, { label: 'Japan', value: 2100 }, { label: 'Brazil', value: 1700 }] },
]

// Tally: invoicing for small studios (product-hero, showcase and bento demos).
export const ledgerApp: AppScreen = {
  name: 'Tally',
  url: 'app.tally.studio/invoices',
  nav: ['Overview', 'Invoices', 'Clients', 'Expenses', 'Reports', 'Settings'],
  active: 'Invoices',
  heading: 'Invoices',
  action: 'New invoice',
  stats: [{ label: 'Outstanding', value: '$18,240', delta: '6 invoices' }, { label: 'Paid this month', value: '$42,915', delta: '+18%' }, { label: 'Avg. days to pay', value: '9.4', delta: '−3.1' }],
  columns: ['Client', 'Invoice', 'Due', 'Amount'],
  rows: [
    { id: 'r1', cells: ['Hollow Oak Coffee', '#1042', 'Today', '$3,200'], status: 'Overdue', tone: 'bad' },
    { id: 'r2', cells: ['Marlow & Finch', '#1041', 'Jun 14', '$8,750'], status: 'Viewed', tone: 'accent' },
    { id: 'r3', cells: ['Northfield Rowing', '#1040', 'Jun 18', '$1,480'], status: 'Sent', tone: 'neutral' },
    { id: 'r4', cells: ['Juno Ceramics', '#1039', 'Jun 02', '$4,100'], status: 'Paid', tone: 'good' },
    { id: 'r5', cells: ['Kestrel Bikes', '#1038', 'May 29', '$960'], status: 'Paid', tone: 'good' },
  ],
}
export const ledgerShowcase: ShowcaseItem[] = [
  { id: 'chase', title: 'Reminders that sound like you', text: 'A polite nudge on day three, a firmer one on day ten. You write them once.', screen: { ...ledgerApp, url: 'app.tally.studio/reminders', active: 'Invoices', heading: 'Reminder schedule', action: 'Edit tone', stats: undefined, columns: ['Step', 'When', 'Channel'], rows: [{ id: 'a', cells: ['Friendly nudge', 'Day 3', 'Email'], status: 'On', tone: 'good' }, { id: 'b', cells: ['Second nudge', 'Day 10', 'Email + SMS'], status: 'On', tone: 'good' }, { id: 'c', cells: ['Late fee notice', 'Day 30', 'Email'], status: 'Off', tone: 'neutral' }, { id: 'd', cells: ['Call me instead', 'Day 45', 'Task'], status: 'On', tone: 'good' }] } },
  { id: 'reconcile', title: 'Payments match themselves', text: 'Bank deposits land on the right invoice, even when the client pays two at once.', screen: { ...ledgerApp, url: 'app.tally.studio/bank', active: 'Overview', heading: 'Bank feed · matched', action: 'Connect bank', stats: undefined, columns: ['Deposit', 'Matched to', 'Date', 'Amount'], rows: [{ id: 'a', cells: ['JUNO CERAMICS LTD', '#1039', 'Jun 02', '$4,100'], status: 'Matched', tone: 'good' }, { id: 'b', cells: ['KESTREL BIKES', '#1038', 'May 29', '$960'], status: 'Matched', tone: 'good' }, { id: 'c', cells: ['M&F STUDIO', '#1035 + #1036', 'May 27', '$6,300'], status: 'Split', tone: 'accent' }, { id: 'd', cells: ['STRIPE PAYOUT', '3 invoices', 'May 24', '$2,215'], status: 'Review', tone: 'warn' }] } },
  { id: 'clients', title: 'Know who pays late before they do', text: 'Every client gets a pay score from their history, so you can ask for a deposit.', screen: { ...ledgerApp, url: 'app.tally.studio/clients', active: 'Clients', heading: 'Clients', action: 'Add client', stats: undefined, columns: ['Client', 'Projects', 'Avg. days', 'Billed'], rows: [{ id: 'a', cells: ['Marlow & Finch', '7', '6', '$61,200'], status: 'A', tone: 'good' }, { id: 'b', cells: ['Juno Ceramics', '3', '11', '$12,900'], status: 'B', tone: 'accent' }, { id: 'c', cells: ['Hollow Oak Coffee', '4', '38', '$14,400'], status: 'D', tone: 'bad' }, { id: 'd', cells: ['Northfield Rowing', '2', '14', '$5,920'], status: 'B', tone: 'accent' }] } },
  { id: 'tax', title: 'A tax pot that fills itself', text: 'Set aside a share of each payment, so April is just another month.', screen: { ...ledgerApp, url: 'app.tally.studio/reports/tax', active: 'Reports', heading: 'Set aside for tax', action: 'Export', stats: [{ label: 'In the pot', value: '$11,382' }, { label: 'Rate', value: '24%' }, { label: 'Due in', value: '41 days' }], columns: ['Payment', 'Date', 'Set aside'], rows: [{ id: 'a', cells: ['Juno Ceramics', 'Jun 02', '$984'] }, { id: 'b', cells: ['Kestrel Bikes', 'May 29', '$230'] }, { id: 'c', cells: ['Marlow & Finch', 'May 27', '$1,512'] }] } },
]
export const ledgerBento: BentoCard[] = [
  { id: 'paid', eyebrow: 'CASH FLOW', title: 'Paid 3.1 days sooner', text: 'The average studio’s invoices clear faster in their first month on Tally.', kind: 'metric', value: 42915, prefix: '$', caption: 'collected in June' },
  { id: 'cmd', eyebrow: 'KEYBOARD', title: 'Invoice from anywhere', text: 'Press ⌘K, type the client, hit return. The draft is already filled in.', kind: 'command', query: 'invoice marlow', lines: [{ id: 'a', label: 'Marlow & Finch', meta: 'Brand refresh · 32h' }, { id: 'b', label: 'Marlow Dental', meta: 'Website · fixed' }] },
  { id: 'bars', eyebrow: 'REPORTS', title: 'Months, not spreadsheets', text: 'Revenue by month and client, with the slow payers flagged.', kind: 'bars', bars: [18, 22, 19, 27, 31, 26, 34, 38, 35, 43], caption: 'Revenue, last 10 months' },
  { id: 'feed', eyebrow: 'ACTIVITY', title: 'Every step, logged', text: 'Opened, viewed, paid. You know before you think to check.', kind: 'activity', lines: [{ id: 'a', label: 'Juno Ceramics', meta: 'paid #1039 · 2m', tone: 'good' }, { id: 'b', label: 'Marlow & Finch', meta: 'viewed #1041 · 1h', tone: 'accent' }, { id: 'c', label: 'Hollow Oak Coffee', meta: 'reminder sent · 3h', tone: 'warn' }] },
]

// UI batch 4
import type { Notice } from '@uiverse/core/notification-list'
import type { AgendaEvent } from '@uiverse/core/agenda'
import type { WeatherHour } from '@uiverse/core/weather-card'
import type { ThreadComment } from '@uiverse/core/comment-thread'
import type { ShortcutGroup } from '@uiverse/core/shortcut-list'
import type { Reaction } from '@uiverse/core/reaction-bar'
export const notices: Notice[] = [
  { id: 'n1', kind: 'mention', title: 'Priya mentioned you', text: '“@you can we ship the sheet fix today?”', time: '2m', unread: true },
  { id: 'n2', kind: 'deploy', title: 'Production deploy finished', text: 'uiverse.dev · 41s · 3 checks passed', time: '18m', unread: true },
  { id: 'n3', kind: 'billing', title: 'Invoice paid', text: 'Northwind paid INV-1042 ($3,200)', time: '1h', unread: true },
  { id: 'n4', kind: 'comment', title: 'Jonas replied in #motion', text: 'Springs feel right at 380ms now.', time: 'Yesterday' },
]
export const thread: ThreadComment[] = [
  { id: 'c1', author: 'Maya Chen', text: 'The sheet now carries the fling into the spring. Try flicking it closed from halfway.', time: '2h', likes: 12, replies: [
    { id: 'c1a', author: 'Jonas Weber', text: 'Feels native on iOS. Rubber-banding past the top is lovely.', time: '1h', likes: 4 },
    { id: 'c1b', author: 'Priya Nair', text: 'Checked with reduced motion: it snaps without the bounce. 👍', time: '48m', likes: 2 },
  ] },
  { id: 'c2', author: 'Kofi Mensah', text: 'Can we get the same fling on the swipe deck?', time: '35m', likes: 3 },
]
export const shortcuts: ShortcutGroup[] = [
  { id: 'nav', label: 'Navigation', items: [{ keys: ['⌘', 'K'], label: 'Open the command menu' }, { keys: ['G', 'I'], label: 'Go to inbox' }, { keys: ['G', 'P'], label: 'Go to projects' }] },
  { id: 'edit', label: 'Editing', items: [{ keys: ['⌘', 'B'], label: 'Bold' }, { keys: ['⌘', 'I'], label: 'Italic' }, { keys: ['⌘', '⇧', 'X'], label: 'Strikethrough' }, { keys: ['⌘', 'Z'], label: 'Undo' }] },
  { id: 'view', label: 'View', items: [{ keys: ['⌘', '\\'], label: 'Toggle the sidebar' }, { keys: ['⌘', '.'], label: 'Toggle dark mode' }] },
]
export const agendaEvents: AgendaEvent[] = [
  { id: 'e1', title: 'Design review', start: '09:00', end: '10:00', where: 'Studio', tone: 'violet' },
  { id: 'e2', title: 'Standup', start: '10:15', end: '10:30', tone: 'blue' },
  { id: 'e3', title: 'Lunch with Kofi', start: '12:30', end: '13:30', where: 'Café Lua', tone: 'green' },
  { id: 'e4', title: 'Ship v2.4', start: '14:00', end: '15:30', where: 'Release room', tone: 'amber' },
  { id: 'e5', title: '1:1 with Priya', start: '16:00', end: '16:30', tone: 'rose' },
]
export const forecast: WeatherHour[] = [
  { time: 'Now', temp: 17, sky: 'rain' }, { time: '2 PM', temp: 18, sky: 'rain' }, { time: '3 PM', temp: 19, sky: 'cloud' },
  { time: '4 PM', temp: 19, sky: 'sun' }, { time: '5 PM', temp: 17, sky: 'cloud' }, { time: '6 PM', temp: 15, sky: 'cloud' },
]
export const reactions: Reaction[] = [
  { emoji: '🎉', label: 'Party', count: 12, mine: true },
  { emoji: '🚀', label: 'Rocket', count: 7 },
  { emoji: '👀', label: 'Eyes', count: 3 },
]

// UI batch 5
import type { LogLine } from '@uiverse/core/log-viewer'
import type { Swatch } from '@uiverse/core/color-palette'
import type { OnboardingTask } from '@uiverse/core/onboarding-checklist'
import type { Member } from '@uiverse/core/member-list'
import type { Usage } from '@uiverse/core/usage-meter'
export const diffBefore = `import { animate } from 'animejs'

export function settle(el: HTMLElement, to: number) {
  // Ease into place.
  return animate(el, {
    translateX: to,
    duration: 400,
    ease: 'outCubic',
  })
}

export const SPRING = { stiffness: 170, damping: 26 }
export const SNAP = 12
export const LIMIT = 80`
export const diffAfter = `import { animate } from 'animejs'
import { spring } from './physics'

export function settle(el: HTMLElement, to: number, velocity = 0) {
  // Carry the release velocity into the spring.
  return animate(el, {
    translateX: to,
    ease: spring({ velocity }),
  })
}

export const SPRING = { stiffness: 170, damping: 26 }
export const SNAP = 12
export const LIMIT = 96`
export const jsonSample = { id: 'evt_1Q8', type: 'invoice.paid', live: true, created: 1773312000, data: { invoice: 'INV-1042', amount: 3200, currency: 'usd', customer: { name: 'Northwind', email: 'ap@northwind.dev' } }, attempts: [{ at: '10:02', status: 200 }, { at: '10:02', status: 200 }], note: null }
let logN = 0
const LOG: [LogLine['level'], string][] = [['info', 'Cloning github.com/zernonia/uiverse (main)'], ['info', 'Installing 412 packages with pnpm'], ['warn', 'peer dep: @angular/core 21 expects typescript ~5.9'], ['info', 'Building @uiverse/core (316 files)'], ['debug', 'tsdown: unbundle mode, 4 externals'], ['info', 'Generating adapters for six frameworks'], ['error', 'check: angular/notification-list.ts type error (retrying)'], ['info', 'Retry passed in 3.1s'], ['info', 'Prerendering 645 pages'], ['info', 'Deployed to uiverse.zernonia.workers.dev in 41s']]
const logAt = (i: number) => { const [level, text] = LOG[i % LOG.length]; return { id: `l${logN++}`, time: `10:0${Math.floor(i / 6)}:${String((i * 7) % 60).padStart(2, '0')}`, level, text } }
export const logLines: LogLine[] = Array.from({ length: 7 }, (_, i) => logAt(i))
export const moreLog = (lines: LogLine[]) => [...lines, logAt(lines.length)]
export const palette: Swatch[] = [{ name: 'Abyss', value: '#0b3954' }, { name: 'Tide', value: '#087e8b' }, { name: 'Foam', value: '#bfd7ea' }, { name: 'Coral', value: '#ff5a5f' }, { name: 'Sand', value: '#f4d6a0' }]
export const onboarding: OnboardingTask[] = [
  { id: 'install', title: 'Install the packages', text: 'pnpm add @uiverse/core @uiverse/theme animejs, then the adapter for your framework.', action: 'I’ve installed them', done: true },
  { id: 'theme', title: 'Load the theme', text: 'Import @uiverse/theme once in your entry file. It sits in cascade layers, so your CSS still wins.', action: 'Done' },
  { id: 'copy', title: 'Copy your first component', text: 'Pick one on the site, choose your framework and press Copy code.', action: 'Copied one' },
  { id: 'ship', title: 'Ship it', text: 'Deploy and check it on a phone with reduced motion on and off.', action: 'Shipped' },
]
export const members: Member[] = [
  { id: 'u1', name: 'Ada Lovelace', email: 'ada@tally.studio', role: 'owner', you: true },
  { id: 'u2', name: 'Kofi Mensah', email: 'kofi@tally.studio', role: 'admin' },
  { id: 'u3', name: 'Priya Nair', email: 'priya@tally.studio', role: 'member' },
  { id: 'u4', name: 'Jonas Weber', email: 'jonas@tally.studio', role: 'viewer' },
]
export const usage: Usage[] = [
  { id: 'req', label: 'API requests', used: 742000, limit: 1000000 },
  { id: 'seats', label: 'Seats', used: 9, limit: 10 },
  { id: 'storage', label: 'Storage', used: 48.2, limit: 50, unit: 'GB' },
  { id: 'builds', label: 'Build minutes', used: 1210, limit: 6000, unit: 'min' },
]

// UI batch 6
import type { OrderLine } from '@uiverse/core/order-summary'
import type { ProductColor } from '@uiverse/core/product-card'
import type { SettingsGroup } from '@uiverse/core/settings-list'
import type { Service, Day } from '@uiverse/core/uptime-bars'
import type { Commit } from '@uiverse/core/commit-list'
import type { Stage } from '@uiverse/core/deploy-pipeline'
import type { Peer } from '@uiverse/core/live-cursors'
import type { BrowserTab } from '@uiverse/core/browser-tabs'
export const cart: OrderLine[] = [
  { id: 'o1', name: 'Trail Runner 2', variant: 'Moss · 9', price: 128, qty: 1, hue: 150 },
  { id: 'o2', name: 'Merino crew socks', variant: 'Pack of 3', price: 24, qty: 2, hue: 30 },
  { id: 'o3', name: 'Field cap', variant: 'Sand', price: 32, qty: 1, hue: 70 },
]
export const shoeColors: ProductColor[] = [{ name: 'Moss', hue: 150 }, { name: 'Ember', hue: 30 }, { name: 'Tide', hue: 220 }, { name: 'Dusk', hue: 300 }]
let noticeN = 0
const FRESH = [{ kind: 'comment', title: 'Kofi commented on Pricing page', time: 'now' }, { kind: 'deploy', title: 'Preview ready for #412', time: 'now' }, { kind: 'mention', title: 'Maya mentioned you in Launch', time: 'now' }] as const
export const pushNotice = (items: Notice[]): Notice[] => [{ id: `fresh${noticeN}`, unread: true, ...FRESH[noticeN++ % FRESH.length] }, ...items]
export const settings: SettingsGroup[] = [
  { id: 'notify', label: 'Notifications', items: [
    { id: 'email', label: 'Email digests', text: 'A summary of activity, once a day.', kind: 'switch', value: true },
    { id: 'push', label: 'Push notifications', text: 'Mentions and replies on your phone.', kind: 'switch', value: false },
  ] },
  { id: 'look', label: 'Appearance', items: [
    { id: 'theme', label: 'Theme', kind: 'choice', value: 'System', options: ['Light', 'Dark', 'System'] },
    { id: 'density', label: 'Density', text: 'How much fits on screen.', kind: 'choice', value: 'Comfy', options: ['Compact', 'Comfy'] },
    { id: 'motion', label: 'Reduce motion', text: 'Even when your system allows it.', kind: 'switch', value: false },
  ] },
]
const days = (seed: number, bad: number[] = [], down: number[] = []): Day[] => Array.from({ length: 45 }, (_, i) => (i < seed ? 'none' : down.includes(i) ? 'down' : bad.includes(i) ? 'degraded' : 'up'))
export const services: Service[] = [
  { id: 'api', name: 'API', days: days(0, [12, 30]) },
  { id: 'dash', name: 'Dashboard', days: days(0, [], [21]) },
  { id: 'hooks', name: 'Webhooks', days: days(6, [40, 44]) },
]
export const commits: Commit[] = [
  { id: 'k1', sha: 'a91f3c2e7b4d', message: 'Sheet: carry release velocity into the spring', body: 'Flicks now settle with the speed of the hand.\nReduced motion snaps without the bounce.', author: 'Maya Chen', time: '2 hours ago', day: 'Dec 9, 2026', checks: 'pass' },
  { id: 'k2', sha: '4c0d81f9ae22', message: 'Theme: -webkit-backface-visibility for flip cards', author: 'Jonas Weber', time: '5 hours ago', day: 'Dec 9, 2026', checks: 'running' },
  { id: 'k3', sha: 'e7b2219d03c5', message: 'Angular: name controller types for declaration emit', body: 'TS2742 on every new component; export ./define from core.', author: 'Priya Nair', time: 'yesterday', day: 'Dec 8, 2026', checks: 'fail' },
  { id: 'k4', sha: '0f5aa6b318de', message: 'Site: block and template cards are screenshots', author: 'Kofi Mensah', time: 'yesterday', day: 'Dec 8, 2026', checks: 'pass' },
]
export const stages: Stage[] = [{ id: 'clone', name: 'Clone', seconds: 2 }, { id: 'install', name: 'Install', seconds: 6 }, { id: 'build', name: 'Build', seconds: 9 }, { id: 'test', name: 'Test', seconds: 7, fails: true }, { id: 'deploy', name: 'Deploy', seconds: 4 }]
export const peers: Peer[] = [{ id: 'p1', name: 'Maya', hue: 300 }, { id: 'p2', name: 'Kofi', hue: 160 }, { id: 'p3', name: 'Priya', hue: 40 }]
export const browserTabs: BrowserTab[] = [{ id: 't1', title: 'uiverse · Components', url: 'uiverse.dev/browse' }, { id: 't2', title: 'Pull request #412', url: 'github.com/zernonia/uiverse/pull/412' }, { id: 't3', title: 'Springs, explained', url: 'uiverse.dev/blog/springs' }]
