import { P, Q, FACES, face, photo, faceN, who, zoom } from './photos'
import type { SwipeDeckItem } from '@uispace/core/swipe-deck'
import type { AppScreen } from '@uispace/core/blocks/hero-product'
import type { ShowcaseItem } from '@uispace/core/blocks/features-showcase'
import type { BentoCard } from '@uispace/core/blocks/bento-product'

export const trips: SwipeDeckItem[] = [
  { id: 'kyoto', title: 'Kyoto', subtitle: 'Temples and tea houses', color: 'oklch(0.5 0.17 25)', image: photo(P.kyoto, 640, 860) },
  { id: 'lisbon', title: 'Lisbon', subtitle: 'Tiles, trams, pastéis', color: 'oklch(0.6 0.14 230)', image: photo(P.lisbon, 640, 860) },
  { id: 'marrakesh', title: 'Marrakesh', subtitle: 'Souks and riads', color: 'oklch(0.5 0.15 60)', image: photo(P.marrakesh, 640, 860) },
  { id: 'reykjavik', title: 'Reykjavík', subtitle: 'Hot springs, long light', color: 'oklch(0.58 0.12 190)', image: photo(P.vik, 640, 860) },
  { id: 'oaxaca', title: 'Oaxaca', subtitle: 'Mole and mezcal', color: 'oklch(0.55 0.17 330)', image: photo(P.oaxaca, 640, 860) },
]

export const describe = (e: { item: SwipeDeckItem; dir: 1 | -1 }) => `${e.dir > 0 ? 'Liked' : 'Passed on'} ${e.item.title}`

import type { ToastInput } from '@uispace/core/toaster'
import type { LightboxItem } from '@uispace/core/lightbox'

export const photos: LightboxItem[] = [
  { id: 'dunes', title: 'Dunes at dawn', color: 'oklch(0.72 0.13 65)', src: photo(P.dunes, 1200, 900) },
  { id: 'fjord', title: 'Fjord', color: 'oklch(0.55 0.1 220)', src: photo(P.fjord, 1200, 900) },
  { id: 'moss', title: 'Moss forest', color: 'oklch(0.58 0.12 145)', src: photo(P.moss, 1200, 900) },
  { id: 'lava', title: 'Lava field', color: 'oklch(0.5 0.17 30)', src: photo(P.lava, 1200, 900) },
  { id: 'glacier', title: 'Glacier', color: 'oklch(0.78 0.07 210)', src: photo(P.glacier, 1200, 900) },
  { id: 'lavender', title: 'Lavender rows', color: 'oklch(0.6 0.13 300)', src: photo(P.lavender, 1200, 900) },
]

export const SNAPS = [0, 0.4, 0.92]
export const tracks = [
  { id: 't1', title: 'Low Tide', artist: 'Ines Moreau', image: photo(P.shore, 96, 96) },
  { id: 't2', title: 'Paper Lanterns', artist: 'Kofi Mensah', image: photo(P.ember, 96, 96) },
  { id: 't3', title: 'Northbound', artist: 'The Fjords', image: photo(P.aurora, 96, 96) },
  { id: 't4', title: 'Lavender Hour', artist: 'Mira Sol', image: photo(P.lavender, 96, 96) },
  { id: 't5', title: 'Dune Drive', artist: 'Ines Moreau', image: photo(P.dunes, 96, 96) },
  { id: 't6', title: 'Moss', artist: 'Small Weather', image: photo(P.moss, 96, 96) },
  { id: 't7', title: 'Red Clay', artist: 'Oaxaca Radio', image: photo(P.lava, 96, 96) },
  { id: 't8', title: 'Prism', artist: 'Aiko Tanaka', image: photo(P.prism, 96, 96) },
  { id: 't9', title: 'First Frost', artist: 'The Fjords', image: photo(P.frost, 96, 96) },
  { id: 't10', title: 'Night Souk', artist: 'Kofi Mensah', image: photo(P.souk, 96, 96) },
  { id: 't11', title: 'Shoreline', artist: 'Mira Sol', image: photo(P.barrel, 96, 96) },
  { id: 't12', title: 'Fuji, Early', artist: 'Aiko Tanaka', image: photo(P.fuji, 96, 96) },
]
export const snapName = (snap: number) => ['Closed', 'Half open', 'Fully open'][snap]

import type { DockItem } from '@uispace/core/dock'

export const apps: DockItem[] = [
  { id: 'files', label: 'Files', icon: '🗂', color: 'oklch(0.5 0.15 250)' },
  { id: 'compass', label: 'Compass', icon: '🧭', color: 'oklch(0.5 0.12 200)' },
  { id: 'mail', label: 'Mail', icon: '💌', color: 'oklch(0.6 0.16 265)' },
  { id: 'music', label: 'Music', icon: '🎧', color: 'oklch(0.5 0.2 15)' },
  { id: 'photos', label: 'Photos', icon: '🌷', color: 'oklch(0.72 0.15 80)' },
  { id: 'settings', label: 'Settings', icon: '⚙', color: 'oklch(0.55 0.02 260)' },
]

export const money: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD' }
export const nextValue = (v: number) => Math.round((v + (Math.random() * 2400 - 600)) * 100) / 100
const messages: ToastInput[] = [
  { title: 'Event created', description: 'Friday, 10:00 — Design review' },
  { type: 'success', title: 'Saved', description: 'All changes are synced.' },
  { type: 'warning', title: 'You are offline', description: 'Changes will sync when you are back.' },
  { type: 'error', title: 'Payment failed', description: 'Your card was declined.' },
  { title: 'Invite sent', description: 'Ada will get an email shortly.' },
  { title: 'Copied to clipboard' },
]
let shown = 0
export const nextToast = () => messages[shown++ % messages.length]

export const words = ['uispace', 'motion', 'any framework']
export const nextWord = (w: string) => words[(words.indexOf(w) + 1) % words.length]

export const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'activity', label: 'Activity' },
  { id: 'settings', label: 'Settings' },
  { id: 'billing', label: 'Billing' },
]
export const features = [
  { id: 'springs', title: 'Real springs', body: 'Motion keeps the velocity your hand gave it.', icon: '🪀', hue: 25 },
  { id: 'six', title: 'Six frameworks', body: 'One spec, idiomatic code for each.', icon: '🧩', hue: 150 },
  { id: 'theme', title: 'One theme', body: 'A single stylesheet styles them all.', icon: '🎨', hue: 300 },
  { id: 'tests', title: 'Real-mouse tests', body: 'Every gesture, every framework.', icon: '🖱️', hue: 230 },
]
export const covers = [
  { id: 'dawn', title: 'Dawn', color: 'oklch(0.72 0.14 60)', image: photo(P.dawn, 480, 480) },
  { id: 'tide', title: 'Tide', color: 'oklch(0.6 0.12 220)', image: photo(P.shore, 480, 480) },
  { id: 'fern', title: 'Fern', color: 'oklch(0.5 0.13 150)', image: photo(P.fern, 480, 480) },
  { id: 'ember', title: 'Ember', color: 'oklch(0.58 0.18 30)', image: photo(P.ember, 480, 480) },
  { id: 'dusk', title: 'Dusk', color: 'oklch(0.5 0.15 300)', image: photo(P.dusk, 480, 480) },
  { id: 'frost', title: 'Frost', color: 'oklch(0.8 0.06 210)', image: photo(P.frost, 480, 480) },
  { id: 'moss', title: 'Moss', color: 'oklch(0.5 0.09 130)', image: photo(P.moss, 480, 480) },
]
export const frameworks = ['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Web Components']
export const lines = ['Motion that feels native, in every framework.', 'Write it once. Ship it six ways.']
export const nextLine = (l: string) => lines[(lines.indexOf(l) + 1) % lines.length]

export const phrases = ['Build once.', 'Ship to React, Vue and Svelte.', 'Solid, Angular, Web Components too.']
export const people = [
  { id: 'ada', name: 'Ada Lovelace', color: 'oklch(0.5 0.16 25)', src: faceN(0) },
  { id: 'alan', name: 'Alan Turing', color: 'oklch(0.6 0.13 220)', src: faceN(1) },
  { id: 'grace', name: 'Grace Hopper', color: 'oklch(0.5 0.14 150)', src: faceN(2) },
  { id: 'linus', name: 'Linus Torvalds', color: 'oklch(0.5 0.15 70)', src: faceN(3) },
  { id: 'margaret', name: 'Margaret Hamilton', color: 'oklch(0.55 0.15 300)', src: faceN(4) },
  { id: 'dennis', name: 'Dennis Ritchie', color: 'oklch(0.58 0.1 260)', src: faceN(5) },
  { id: 'barbara', name: 'Barbara Liskov', color: 'oklch(0.6 0.12 340)', src: faceN(6) },
]
export const stepsList = [
  { id: 'account', label: 'Account' },
  { id: 'profile', label: 'Profile' },
  { id: 'team', label: 'Team' },
  { id: 'done', label: 'Done' },
]
export const todos = [
  { id: 'tickets', label: 'Book the train to Kyoto', done: true },
  { id: 'camera', label: 'Charge the camera' },
  { id: 'ryokan', label: 'Email the ryokan' },
  { id: 'snacks', label: 'Buy far too many snacks' },
]
export const tracksList = [
  { id: 'tide', label: 'Low Tide', meta: '3:42', image: photo(P.shore, 96, 96) },
  { id: 'lanterns', label: 'Paper Lanterns', meta: '4:08', image: photo(P.ember, 96, 96) },
  { id: 'north', label: 'Northbound', meta: '2:57', image: photo(P.aurora, 96, 96) },
  { id: 'lavender', label: 'Lavender Hour', meta: '5:16', image: photo(P.lavender, 96, 96) },
  { id: 'dune', label: 'Dune Drive', meta: '3:30', image: photo(P.dunes, 96, 96) },
]
export const projects = [
  { id: 'aurora', title: 'Northern lights', meta: 'Tromsø · Feb', color: 'oklch(0.6 0.16 280)', image: photo(P.aurora, 560, 380) },
  { id: 'kyoto', title: 'Temple season', meta: 'Kyoto · Nov', color: 'oklch(0.5 0.16 25)', image: photo(P.kyoto, 560, 380) },
  { id: 'lavender', title: 'Lavender rows', meta: 'Provence · Jul', color: 'oklch(0.6 0.12 300)', image: photo(P.lavender, 560, 380) },
  { id: 'fjord', title: 'Fjord crossing', meta: 'Lofoten · Jun', color: 'oklch(0.7 0.14 220)', image: photo(P.fjord, 560, 380) },
]
export const actions = [
  { id: 'note', label: 'New note', icon: '📝' },
  { id: 'photo', label: 'Photo', icon: '📷' },
  { id: 'link', label: 'Link', icon: '🔗' },
  { id: 'file', label: 'File', icon: '📄' },
]

// UI components
export const cycle = <T,>(list: readonly T[], current: T) => list[(list.indexOf(current) + 1) % list.length]
export const alertVariants = ['default', 'info', 'success', 'warning', 'destructive'] as const
export const badgeVariants = ['default', 'solid', 'outline', 'success', 'warning', 'destructive'] as const
export const statuses = ['online', 'degraded', 'offline', 'maintenance'] as const
export const crumbs = [
  { id: 'home', label: 'Home', href: '#' },
  { id: 'guides', label: 'Guides', href: '#' },
  { id: 'asia', label: 'Asia', href: '#' },
  { id: 'japan', label: 'Japan', href: '#' },
  { id: 'kyoto', label: 'Kyoto' },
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
  { key: 'name', label: 'Trip', sortable: true },
  { key: 'kind', label: 'Season', sortable: true },
  { key: 'size', label: 'From ($)', sortable: true, align: 'end' as const },
]
export const tableRows = [
  { id: 'kyoto', name: '🍁 Kyoto', kind: 'Autumn', size: 1240 },
  { id: 'lisbon', name: '🍋 Lisbon', kind: 'Spring', size: 680 },
  { id: 'reykjavik', name: '🌋 Reykjavík', kind: 'Winter', size: 920 },
  { id: 'oaxaca', name: '🌵 Oaxaca', kind: 'Summer', size: 760 },
  { id: 'marrakesh', name: '🏺 Marrakesh', kind: 'Spring', size: 590 },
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
export const styleOptions = [
  { value: 'bold', label: 'Bold' },
  { value: 'italic', label: 'Italic' },
  { value: 'underline', label: 'Underline' },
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
    { id: 'k1', title: 'Autumn cover shoot', tag: 'Photo', hue: 25, image: photo(P.kyoto, 400, 225), people: [{ name: 'Maya Chen', src: who('Maya Chen', 48) }] },
    { id: 'k2', title: 'Write the travel guide', tag: 'Editorial', hue: 290, people: [{ name: 'Kofi Mensah', src: who('Kofi Mensah', 48) }] },
  ] },
  { id: 'doing', title: 'In progress', cards: [
    { id: 'k3', title: 'Homepage refresh', tag: 'Design', hue: 340, people: [{ name: 'Priya Nair', src: who('Priya Nair', 48) }, { name: 'Jonas Weber', src: who('Jonas Weber', 48) }] },
    { id: 'k4', title: 'Lisbon city page', tag: 'Web', hue: 230, image: photo(P.lisbon, 400, 225), people: [{ name: 'Aiko Tanaka', src: who('Aiko Tanaka', 48) }] },
  ] },
  { id: 'done', title: 'Done', cards: [{ id: 'k5', title: 'New logo', tag: 'Brand', hue: 150, people: [{ name: 'Ada Lovelace', src: who('Ada Lovelace', 48) }] }] },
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
export const codeSample = `import { SwipeDeck } from '@uispace/react/swipe-deck'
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
  { id: 't1', kind: 'command' as const, text: 'pnpm add @uispace/core @uispace/theme' },
  { id: 't2', kind: 'output' as const, text: 'Packages: +3' },
  { id: 't3', kind: 'output' as const, text: 'Progress: resolved 42, reused 42, downloaded 0, added 3' },
  { id: 't4', kind: 'success' as const, text: '✓ Done in 1.2s' },
  { id: 't5', kind: 'command' as const, text: 'pnpm dev' },
  { id: 't6', kind: 'success' as const, text: '➜ Local: http://localhost:5173/' },
]
export const chatMessages = [
  { id: 'm1', from: 'them' as const, text: 'Did you book the ryokan?', time: '9:41' },
  { id: 'm2', from: 'me' as const, text: 'Booked, garden view 🌸', time: '9:42' },
  { id: 'm3', from: 'me' as const, text: 'Packing snacks first 🍡', time: '9:42' },
]
export const addReply = <T extends { id: string }>(list: T[]) =>
  [...list, { id: `m${list.length + 1}`, from: list.length % 2 ? 'them' : 'me', text: list.length % 2 ? 'Perfect. See you at the station 🚄' : 'Can’t wait!', time: '9:43' }] as T[]
/** A chat's message of your own, just sent. */
export const sayIn = <T extends { id: string }>(list: T[], text: string) =>
  [...list, { id: `m${list.length + 1}`, from: 'me', text, time: '9:44' }] as T[]
export const limelightItems = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'search', label: 'Search', icon: '⌕' },
  { id: 'likes', label: 'Likes', icon: '♡' },
  { id: 'profile', label: 'Profile', icon: '◯' },
]
export const tooltipPeople = [
  { id: 'p1', name: 'Zernonia', role: 'Creator', initials: 'ZN', color: 'oklch(0.5 0.17 290)', image: faceN(7) },
  { id: 'p2', name: 'Ava Lim', role: 'Design', initials: 'AL', color: 'oklch(0.5 0.16 25)', image: faceN(8) },
  { id: 'p3', name: 'Kai Chen', role: 'Engineering', initials: 'KC', color: 'oklch(0.5 0.13 200)', image: faceN(9) },
  { id: 'p4', name: 'Mia Tan', role: 'Product', initials: 'MT', color: 'oklch(0.5 0.14 140)', image: faceN(10) },
]
export const pinItems = [
  { id: 'p-a', title: '🚀 Launch checklist', meta: 'Edited 2h ago', pinned: true },
  { id: 'p-b', title: '💸 Pricing page copy', meta: 'Edited yesterday' },
  { id: 'p-c', title: '🌷 Spring campaign', meta: 'Edited 3 days ago' },
  { id: 'p-d', title: '🎧 Podcast ideas', meta: 'Edited last week' },
]
export const dataEntries = [
  { id: 'd1', label: 'Status', value: 'Active', tone: 'ok' as const },
  { id: 'd2', label: 'Plan', value: 'Pro · lifetime' },
  { id: 'd3', label: 'License key', value: 'UV-7Q2K-91XP', copyable: true },
  { id: 'd4', label: 'Frameworks', value: '6' },
]
export const zoomImage = photo(P.souk, 1400, 900)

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
    { id: 'home', label: 'Home', icon: '🏡' },
    { id: 'inbox', label: 'Inbox', icon: '📬', badge: '4' },
    { id: 'projects', label: 'Projects', icon: '🗂️', children: [{ id: 'p-site', label: 'Website' }, { id: 'p-app', label: 'Mobile app' }, { id: 'p-brand', label: 'Brand' }] },
  ] },
  { id: 'more', label: 'Account', items: [
    { id: 'billing', label: 'Billing', icon: '💳' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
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
  { id: 'b1', size: 'wide', stat: '174', title: 'Components', text: 'UI, motion, blocks and templates, all in one library.' },
  { id: 'b2', size: 'tall', stat: '6', title: 'Frameworks', text: 'React, Vue, Svelte, Solid, Angular and Web Components.' },
  { id: 'b3', title: 'Springs', text: 'Physics-based motion from anime.js.' },
  { id: 'b4', title: 'Gestures', text: 'Drag, flick and rubber-band from UI SDK.' },
  { id: 'b5', size: 'wide', stat: '0 ms', title: 'Reduced motion', text: 'Every spring token respects the reader’s setting.' },
]
export const plans = [
  { id: 'free', name: 'Starter', monthly: 0, yearly: 0, blurb: 'For side projects.', features: ['All open components', 'Six frameworks', 'Community support'], cta: 'Start free' },
  { id: 'pro', name: 'Pro', monthly: 19, yearly: 182, blurb: 'For products in production.', features: ['Everything in Starter', 'Blocks and templates', 'Figma kit', 'Priority email'], featured: true, cta: 'Get Pro' },
  { id: 'team', name: 'Team', monthly: 49, yearly: 470, blurb: 'For teams shipping together.', features: ['Everything in Pro', '10 seats', 'Private Figma kit', 'Shared licence'], cta: 'Contact sales' },
]
export const comparePlans = ['Starter', 'Pro', 'Team']
export const compareRows = [
  { feature: 'Open components', values: [true, true, true] },
  { feature: 'Blocks and templates', values: [false, true, true] },
  { feature: 'Blocks', values: ['8', 'All', 'All'] },
  { feature: 'Seats', values: ['1', '1', '10'] },
  { feature: 'Figma kit', values: [false, false, true] },
  { feature: 'Support', values: ['Community', 'Email', 'Priority'] },
]
export const testimonials = [
  { id: 't1', quote: 'We replaced three animation libraries with one. The swipe deck alone saved us a week.', name: 'Maya Chen', role: 'Design engineer, Linear-ish', avatar: who('Maya Chen', 96) },
  { id: 't2', quote: 'The same component in our Vue app and our React app. It even feels the same.', name: 'Jonas Weber', role: 'Frontend lead, Northwind', avatar: who('Jonas Weber', 96) },
  { id: 't3', quote: 'Keyboard support on every gesture. Our accessibility audit had nothing to say.', name: 'Priya Nair', role: 'Staff engineer, Lumen', avatar: who('Priya Nair', 96) },
  { id: 't4', quote: 'Copying a file instead of installing a black box is exactly what we wanted.', name: 'Tom Hardy', role: 'Founder, Shiplog', avatar: who('Tom Hardy', 96) },
  { id: 't5', quote: 'The blocks made our landing page. People ask how we built it.', name: 'Aiko Tanaka', role: 'Indie hacker', avatar: who('Aiko Tanaka', 96) },
  { id: 't6', quote: 'Springs that respect reduced motion out of the box. Thank you.', name: 'Sam Ortiz', role: 'Product designer, Kite', avatar: who('Sam Ortiz', 96) },
]
export const faqs = [
  { id: 'q1', question: 'Which frameworks are supported?', answer: 'React, Vue, Svelte, Solid, Angular and plain Web Components. Each component is generated for all six from one spec.' },
  { id: 'q2', question: 'Do I install a package or copy files?', answer: 'Both: install the small core and theme once, then copy the components you use into your app and change them freely.' },
  { id: 'q3', question: 'Is it really free?', answer: 'Yes. Every component, block and template is MIT, with no account and no licence key.' },
  { id: 'q4', question: 'Can I use it in client work?', answer: 'Yes. Everything is MIT, so use it in as many projects as you like, for you or your clients.' },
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
  { id: 'm1', name: 'Zernonia', role: 'Founder', bio: 'Built Reka UI and shadcn-vue; now making motion feel native everywhere.', avatar: who('Zernonia', 96) },
  { id: 'm2', name: 'Ava Lim', role: 'Design', bio: 'Draws the parts, then argues with the springs until they feel right.', avatar: who('Ava Lim', 96) },
  { id: 'm3', name: 'Kenji Chua', role: 'Engineering', bio: 'Owns the generator that turns one spec into six frameworks.', avatar: who('Kenji Chua', 96) },
  { id: 'm4', name: 'Mia Tan', role: 'Developer relations', bio: 'Writes the docs and the demos, and answers every question.', avatar: who('Mia Tan', 96) },
]
export const contactDetails = [
  { id: 'c1', label: 'Email', value: 'hello@uispace.dev' },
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
  { id: 'v1', quote: 'We replaced three animation libraries with one core and our bundle shrank by a third.', name: 'Maya Chen', role: 'Staff engineer, Northwind', rating: 5, avatar: who('Maya Chen', 96) },
  { id: 'v2', quote: 'The drag-to-dismiss sheet feels exactly like iOS. Our users noticed before we told them.', name: 'Tomás Rivera', role: 'Mobile lead, Fieldnote', rating: 5, avatar: who('Tomás Rivera', 96) },
  { id: 'v3', quote: 'Docs are excellent. Every part has its data attributes listed, so theming took an afternoon.', name: 'Aisha Bello', role: 'Design engineer', rating: 5, avatar: who('Aisha Bello', 96) },
  { id: 'v4', quote: 'Same component in our Vue admin and our React marketing site. That alone paid for Pro.', name: 'Jonas Weber', role: 'CTO, Kettle', rating: 4, avatar: who('Jonas Weber', 96) },
  { id: 'v5', quote: 'Reduced motion is handled everywhere without us thinking about it.', name: 'Priya Nair', role: 'Accessibility lead', rating: 5, avatar: who('Priya Nair', 96) },
  { id: 'v6', quote: 'Copy-and-own is the right model. We changed the markup and kept the behaviour.', name: 'Leo Martin', role: 'Frontend developer', rating: 4, avatar: who('Leo Martin', 96) },
  { id: 'v7', quote: 'The motion looks like we hired a studio. Setup took ten minutes.', name: 'Hana Sato', role: 'Founder, Lumen', rating: 5, avatar: who('Hana Sato', 96) },
  { id: 'v8', quote: 'Keyboard support on the kanban board is better than in the tools we pay for.', name: 'Sam Okafor', role: 'Product engineer', rating: 5, avatar: who('Sam Okafor', 96) },
  { id: 'v9', quote: 'Our Angular team finally gets the nice components too.', name: 'Elena Rossi', role: 'Engineering manager', rating: 4, avatar: who('Elena Rossi', 96) },
]
export const priceStops = [
  { value: 1000, price: 0 }, { value: 10000, price: 19 }, { value: 50000, price: 49 }, { value: 100000, price: 89 },
  { value: 250000, price: 179 }, { value: 500000, price: 299 }, { value: 1000000, price: 499 },
]
export const sliderFeatures = ['Every component and block', 'Unlimited projects', 'Email support', 'Cancel any time']
export const posts = [
  { id: 'p1', title: 'Why release velocity matters', excerpt: 'A drag that ends with a fling should keep moving. Here is how we carry velocity into springs.', category: 'Motion', date: '2026-11-28', minutes: 6, author: 'Maya Chen', hue: 265, image: photo(Q.swatches, 720, 450) },
  { id: 'p2', title: 'One core, six frameworks', excerpt: 'How a framework-free controller keeps React, Vue and Angular behaving exactly the same.', category: 'Engineering', date: '2026-11-19', minutes: 9, author: 'Jonas Weber', hue: 200, image: photo(Q.monitors, 720, 450) },
  { id: 'p3', title: 'Designing for reduced motion', excerpt: 'Turning animation off is not enough. What to show instead, and when to keep a fade.', category: 'Accessibility', date: '2026-11-10', minutes: 5, author: 'Priya Nair', hue: 150, image: photo(P.dawn, 720, 450) },
  { id: 'p4', title: 'Rubber-banding, explained', excerpt: 'The maths behind the stretch you feel at the end of a list, and how to tune it.', category: 'Motion', date: '2026-10-30', minutes: 7, author: 'Tomás Rivera', hue: 25, image: photo(P.silk, 720, 450) },
  { id: 'p5', title: 'Shipping WebGL without the weight', excerpt: 'Lazy scenes, shared contexts and a fallback that still looks good.', category: 'Engineering', date: '2026-10-21', minutes: 8, author: 'Hana Sato', hue: 320, image: photo(P.earth, 720, 450) },
  { id: 'p6', title: 'Focus rings people like', excerpt: 'A ring that snaps in, an inset for rows and a halo for fields.', category: 'Accessibility', date: '2026-10-12', minutes: 4, author: 'Aisha Bello', hue: 90, image: photo(Q.deskPlants, 720, 450) },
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
  { id: 'pro', name: 'Pro', price: '$19 / mo', text: 'Every block and template.' },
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
  { label: 'Q1 ’27', values: { subscriptions: 74, services: 22, marketplace: 28 } },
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
/** Another score between 5 and 98, always at least 8 away: a new value that lands on the old one looks broken. */
export const nextScore = (v: number) => {
  const step = Math.round(8 + Math.random() * 27) * (Math.random() < 0.5 ? -1 : 1)
  return v + step < 5 || v + step > 98 ? v - step : v + step
}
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
import type { Notice } from '@uispace/core/notification-list'
import type { AgendaEvent } from '@uispace/core/agenda'
import type { WeatherHour } from '@uispace/core/weather-card'
import type { ThreadComment } from '@uispace/core/comment-thread'
import type { ShortcutGroup } from '@uispace/core/shortcut-list'
import type { Reaction } from '@uispace/core/reaction-bar'
export const notices: Notice[] = [
  { id: 'n1', kind: 'mention', title: 'Priya mentioned you', text: '“@you can we ship the sheet fix today?”', time: '2m', unread: true },
  { id: 'n2', kind: 'deploy', title: 'Production deploy finished', text: 'uispace.dev · 41s · 3 checks passed', time: '18m', unread: true },
  { id: 'n3', kind: 'billing', title: 'Invoice paid', text: 'Northwind paid INV-1042 ($3,200)', time: '1h', unread: true },
  { id: 'n4', kind: 'comment', title: 'Jonas replied in #motion', text: 'Springs feel right at 380ms now.', time: 'Yesterday' },
]
export const thread: ThreadComment[] = [
  { id: 'c1', author: 'Maya Chen', avatar: who('Maya Chen', 96), text: 'The sheet now carries the fling into the spring. Try flicking it closed from halfway.', time: '2h', likes: 12, replies: [
    { id: 'c1a', author: 'Jonas Weber', avatar: who('Jonas Weber', 96), text: 'Feels native on iOS. Rubber-banding past the top is lovely.', time: '1h', likes: 4 },
    { id: 'c1b', author: 'Priya Nair', avatar: who('Priya Nair', 96), text: 'Checked with reduced motion: it snaps without the bounce. 👍', time: '48m', likes: 2 },
  ] },
  { id: 'c2', author: 'Kofi Mensah', avatar: who('Kofi Mensah', 96), text: 'Can we get the same fling on the swipe deck?', time: '35m', likes: 3 },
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
import type { LogLine } from '@uispace/core/log-viewer'
import type { Swatch } from '@uispace/core/color-palette'
import type { OnboardingTask } from '@uispace/core/onboarding-checklist'
import type { Member } from '@uispace/core/member-list'
import type { Usage } from '@uispace/core/usage-meter'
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
const LOG: [LogLine['level'], string][] = [['info', 'Cloning github.com/zernonia/uispace (main)'], ['info', 'Installing 412 packages with pnpm'], ['warn', 'peer dep: @angular/core 21 expects typescript ~5.9'], ['info', 'Building @uispace/core (316 files)'], ['debug', 'tsdown: unbundle mode, 4 externals'], ['info', 'Generating adapters for six frameworks'], ['error', 'check: angular/notification-list.ts type error (retrying)'], ['info', 'Retry passed in 3.1s'], ['info', 'Prerendering 645 pages'], ['info', 'Deployed to uispace.dev in 41s']]
const logAt = (i: number) => { const [level, text] = LOG[i % LOG.length]; return { id: `l${logN++}`, time: `10:0${Math.floor(i / 6)}:${String((i * 7) % 60).padStart(2, '0')}`, level, text } }
export const logLines: LogLine[] = Array.from({ length: 7 }, (_, i) => logAt(i))
export const moreLog = (lines: LogLine[]) => [...lines, logAt(lines.length)]
export const palette: Swatch[] = [{ name: 'Abyss', value: '#0b3954' }, { name: 'Tide', value: '#087e8b' }, { name: 'Foam', value: '#bfd7ea' }, { name: 'Coral', value: '#ff5a5f' }, { name: 'Sand', value: '#f4d6a0' }]
export const onboarding: OnboardingTask[] = [
  { id: 'install', title: 'Install the packages', text: 'pnpm add @uispace/core @uispace/theme animejs, then the adapter for your framework.', action: 'I’ve installed them', done: true },
  { id: 'theme', title: 'Load the theme', text: 'Import @uispace/theme once in your entry file. It sits in cascade layers, so your CSS still wins.', action: 'Done' },
  { id: 'copy', title: 'Copy your first component', text: 'Pick one on the site, choose your framework and press Copy code.', action: 'Copied one' },
  { id: 'ship', title: 'Ship it', text: 'Deploy and check it on a phone with reduced motion on and off.', action: 'Shipped' },
]
export const members: Member[] = [
  { id: 'u1', name: 'Ada Lovelace', avatar: who('Ada Lovelace', 96), email: 'ada@tally.studio', role: 'owner', you: true },
  { id: 'u2', name: 'Kofi Mensah', avatar: who('Kofi Mensah', 96), email: 'kofi@tally.studio', role: 'admin' },
  { id: 'u3', name: 'Priya Nair', avatar: who('Priya Nair', 96), email: 'priya@tally.studio', role: 'member' },
  { id: 'u4', name: 'Jonas Weber', avatar: who('Jonas Weber', 96), email: 'jonas@tally.studio', role: 'viewer' },
]
export const usage: Usage[] = [
  { id: 'req', label: 'API requests', used: 742000, limit: 1000000 },
  { id: 'seats', label: 'Seats', used: 9, limit: 10 },
  { id: 'storage', label: 'Storage', used: 48.2, limit: 50, unit: 'GB' },
  { id: 'builds', label: 'Build minutes', used: 1210, limit: 6000, unit: 'min' },
]

// UI batch 6
import type { OrderLine } from '@uispace/core/order-summary'
import type { ProductColor } from '@uispace/core/product-card'
import type { SettingsGroup } from '@uispace/core/settings-list'
import type { Service, Day } from '@uispace/core/uptime-bars'
import type { Commit } from '@uispace/core/commit-list'
import type { Stage } from '@uispace/core/deploy-pipeline'
import type { Peer } from '@uispace/core/live-cursors'
import type { BrowserTab } from '@uispace/core/browser-tabs'
export const cart: OrderLine[] = [
  { id: 'o1', name: 'Trail Runner 2', variant: 'Ember · 9', price: 128, qty: 1, hue: 150, image: photo(P.sneakerRed, 120, 120) },
  { id: 'o2', name: 'Merino crew socks', variant: 'Pack of 3', price: 24, qty: 2, hue: 30, image: photo(Q.socks, 120, 120) },
  { id: 'o3', name: 'Field cap', variant: 'Sand', price: 32, qty: 1, hue: 70, image: photo(Q.cap, 120, 120) },
]
export const shoeColors: ProductColor[] = [{ name: 'Ember', hue: 25, image: photo(P.sneakerRed, 640, 480) }, { name: 'Cloud', hue: 220, image: photo(P.sneakerWhite, 640, 480) }, { name: 'Pastel', hue: 300, image: photo(P.sneakerPastel, 640, 480) }]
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
  { id: 'k1', sha: 'a91f3c2e7b4d', message: 'Sheet: carry release velocity into the spring', body: 'Flicks now settle with the speed of the hand.\nReduced motion snaps without the bounce.', author: 'Maya Chen', avatar: who('Maya Chen', 64), time: '2 hours ago', day: 'Dec 9, 2026', checks: 'pass' },
  { id: 'k2', sha: '4c0d81f9ae22', message: 'Theme: -webkit-backface-visibility for flip cards', author: 'Jonas Weber', avatar: who('Jonas Weber', 64), time: '5 hours ago', day: 'Dec 9, 2026', checks: 'running' },
  { id: 'k3', sha: 'e7b2219d03c5', message: 'Angular: name controller types for declaration emit', body: 'TS2742 on every new component; export ./define from core.', author: 'Priya Nair', avatar: who('Priya Nair', 64), time: 'yesterday', day: 'Dec 8, 2026', checks: 'fail' },
  { id: 'k4', sha: '0f5aa6b318de', message: 'Site: block and template cards are screenshots', author: 'Kofi Mensah', avatar: who('Kofi Mensah', 64), time: 'yesterday', day: 'Dec 8, 2026', checks: 'pass' },
]
export const stages: Stage[] = [{ id: 'clone', name: 'Clone', seconds: 2 }, { id: 'install', name: 'Install', seconds: 6 }, { id: 'build', name: 'Build', seconds: 9 }, { id: 'test', name: 'Test', seconds: 7, fails: true }, { id: 'deploy', name: 'Deploy', seconds: 4 }]
export const peers: Peer[] = [{ id: 'p1', name: 'Maya', hue: 300 }, { id: 'p2', name: 'Kofi', hue: 160 }, { id: 'p3', name: 'Priya', hue: 40 }]
export const browserTabs: BrowserTab[] = [{ id: 't1', title: 'uispace · Components', url: 'uispace.dev/browse' }, { id: 't2', title: 'Pull request #412', url: 'github.com/zernonia/uispace/pull/412' }, { id: 't3', title: 'Springs, explained', url: 'uispace.dev/blog/springs' }]

// Blocks, fourth set.
import type { PhoneScreen } from '@uispace/core/blocks/hero-app'
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { CompareRow } from '@uispace/core/blocks/features-compare'
import type { ListFeature } from '@uispace/core/blocks/features-list'
import type { CaseMetric } from '@uispace/core/blocks/case-study'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { Platform } from '@uispace/core/blocks/cta-download'

export const phoneScreens: PhoneScreen[] = [
  { id: 'balance', title: 'Total balance', stat: '$12,480', label: '+ $320 this week', hue: 260 },
  { id: 'goals', title: 'Trip to Lisbon', stat: '68%', label: '$1,360 of $2,000 saved', hue: 160, bars: [30, 45, 50, 62, 68, 68, 68] },
  { id: 'bills', title: 'Bills this month', stat: '$842', label: 'Rent due in 3 days', hue: 25, bars: [80, 20, 35, 15, 60, 25, 40] },
]
export const scrollFeatures: ScrollFeature[] = [
  { id: 'spec', title: 'Write one spec', text: 'Describe the markup once: what it renders, which props it takes and what it emits. No framework in sight.', hue: 260, stat: '1 file', lines: [{ id: '0', label: 'props', meta: '4', tone: 'neutral' }, { id: '1', label: 'events', meta: '2', tone: 'neutral' }, { id: '2', label: 'template', meta: '1', tone: 'accent' }] },
  { id: 'core', title: 'Put behaviour in core', text: 'Gestures, physics and timers live in a plain TypeScript controller that every adapter shares.', hue: 200, stat: '0 deps', lines: [{ id: '0', label: 'dock.ts', meta: 'spring', tone: 'accent' }, { id: '1', label: 'gesture', meta: 'velocity', tone: 'neutral' }, { id: '2', label: 'timers', meta: 'cleaned up', tone: 'good' }] },
  { id: 'gen', title: 'Generate six adapters', text: 'React, Vue, Svelte, Solid, Angular and Web Components, each type-checked as it is written.', hue: 150, stat: '6 targets', lines: [{ id: '0', label: 'dock.tsx', meta: 'React, Solid', tone: 'good' }, { id: '1', label: 'dock.vue', meta: 'Vue', tone: 'good' }, { id: '2', label: 'dock.svelte', meta: 'Svelte', tone: 'good' }, { id: '3', label: 'dock.ts', meta: 'Angular, Web', tone: 'good' }] },
  { id: 'test', title: 'Test with a real mouse', text: 'Every change runs browser tests that drag, flick and click in all six frameworks.', hue: 30, stat: '100% green', lines: [{ id: '0', label: 'drags and lets go', meta: '6 of 6', tone: 'good' }, { id: '1', label: 'keyboard', meta: '6 of 6', tone: 'good' }, { id: '2', label: 'reduced motion', meta: '6 of 6', tone: 'good' }] },
]
export const compareFeatures: CompareRow[] = [
  { id: 'fw', label: 'Frameworks', us: '6', them: '1' },
  { id: 'spring', label: 'Release velocity carried into springs', us: true, them: false },
  { id: 'reduced', label: 'Reduced motion respected', us: true, them: true },
  { id: 'a11y', label: 'Keyboard and screen readers', us: true, them: true },
  { id: 'ssr', label: 'Server rendering', us: true, them: true },
  { id: 'webgl', label: 'Spring physics built in', us: true, them: false },
  { id: 'tests', label: 'Real-mouse browser tests', us: true, them: false },
]
export const listFeatures: ListFeature[] = [
  { id: 'core', title: 'One core, six adapters', text: 'Adapters only mount, update and unmount. Fix a bug once and every framework gets it.', tag: 'Architecture' },
  { id: 'physics', title: 'Physics you can feel', text: 'Drags hand their release velocity to the spring, so a flick keeps its speed and a nudge settles gently.' },
  { id: 'theme', title: 'Themeable with tokens', text: 'Colours, radius and fonts come from CSS variables; dark mode and brand themes are a few lines.' },
  { id: 'a11y', title: 'Accessible by default', text: 'Real buttons, labelled regions, keyboard paths and reduced-motion fallbacks on every component.', tag: 'WCAG 2.2' },
]
export const caseMetrics: CaseMetric[] = [
  { id: 'conv', value: 38, suffix: '%', label: 'more trial sign-ups' },
  { id: 'time', value: 9, suffix: ' days', label: 'from kickoff to launch' },
  { id: 'code', value: 60, suffix: '%', label: 'less glue code to maintain' },
]
export const productReviews: Review[] = [
  { id: 'r1', author: 'Maya C.', rating: 5, title: 'The sheet alone sold me', text: 'Flicking it away feels native. We dropped it into the Vue app and the React marketing site the same afternoon.', date: 'Dec 2', helpful: 14, verified: true },
  { id: 'r2', author: 'Jonas W.', rating: 4, title: 'Great motion, docs could go deeper', text: 'Everything animates beautifully. I wanted more examples for theming, but the tokens made sense once I found them.', date: 'Nov 28', helpful: 6, verified: true },
  { id: 'r3', author: 'Priya N.', rating: 5, title: 'Angular support that actually works', text: 'Usually the Angular port is an afterthought. Here it is generated from the same spec and it shows.', date: 'Nov 21', helpful: 9 },
  { id: 'r4', author: 'Kofi M.', rating: 3, title: 'Wanted more charts', text: 'Charts are good but I needed a few more types for our dashboards. Looking forward to the next release.', date: 'Nov 14', helpful: 2, verified: true },
  { id: 'r5', author: 'Ada L.', rating: 5, title: 'Reduced motion done right', text: 'Every component has a calm version. Our accessibility review passed first try.', date: 'Nov 9', helpful: 11 },
]
export const platforms: Platform[] = [
  { id: 'mac', label: 'macOS', detail: 'Apple silicon and Intel · 48 MB' },
  { id: 'win', label: 'Windows', detail: 'Windows 10 and later · 61 MB' },
  { id: 'linux', label: 'Linux', detail: 'AppImage and .deb · 55 MB' },
]
import type { FeaturedPost } from '@uispace/core/blocks/blog-featured'
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { Job } from '@uispace/core/blocks/careers-list'
import type { Episode } from '@uispace/core/blocks/podcast-episodes'
import type { Resource } from '@uispace/core/blocks/resource-library'
import type { Order } from '@uispace/core/blocks/dashboard-orders'
import type { Activity } from '@uispace/core/blocks/dashboard-activity'
import type { Profile } from '@uispace/core/blocks/settings-profile'
import type { BillingPlan, Invoice } from '@uispace/core/blocks/settings-billing'
import type { NotifyEvent } from '@uispace/core/blocks/settings-notifications'

export const featuredPosts: FeaturedPost[] = [
  { id: 'springs', title: 'Springs, explained with your own hands', excerpt: 'Why a flick should keep its speed: carrying release velocity into a spring, and the three numbers that make it feel right.', category: 'Motion', date: 'Dec 4', minutes: 9, author: 'Maya Chen', hue: 265, image: photo(Q.swatches, 1000, 640), avatar: who('Maya Chen', 64) },
  { id: 'six', title: 'One spec, six frameworks', excerpt: 'How a single component file becomes React, Vue, Svelte, Solid, Angular and a Web Component.', category: 'Engineering', date: 'Nov 27', minutes: 7, author: 'Jonas Weber', hue: 200, image: photo(Q.monitors, 560, 360), avatar: who('Jonas Weber', 64) },
  { id: 'reduced', title: 'Designing the calm version first', excerpt: 'Reduced motion is not “no motion”. Here is how we choose what stays.', category: 'Accessibility', date: 'Nov 19', minutes: 5, author: 'Priya Nair', hue: 150, image: photo(P.dawn, 560, 360), avatar: who('Priya Nair', 64) },
  { id: 'mouse', title: 'Testing with a real mouse', excerpt: 'Scripted clicks hide pointer bugs. Our tests drag, flick and hover like a person.', category: 'Testing', date: 'Nov 12', minutes: 6, author: 'Kofi Mensah', hue: 30, image: photo(Q.studioDesk, 560, 360), avatar: who('Kofi Mensah', 64) },
]
export const upcomingEvents: EventItem[] = [
  { id: 'hours', title: 'Office hours: theming', date: '2026-12-16', time: '17:00 UTC', place: '', online: true },
  { id: 'lisbon', title: 'Motion meetup Lisbon', date: '2026-12-18', time: '19:00', place: 'LX Factory, Lisbon', seats: 4, hue: 25 },
  { id: 'workshop', title: 'Workshop: springs from scratch', date: '2027-01-14', time: '16:00 UTC', place: '', online: true, seats: 40 },
  { id: 'berlin', title: 'Design systems night', date: '2027-01-22', time: '18:30', place: 'Factory Görlitzer Park, Berlin', seats: 1, hue: 300 },
]
export const jobs: Job[] = [
  { id: 'fe', title: 'Senior frontend engineer', team: 'Engineering', location: 'Remote (EU)', isNew: true },
  { id: 'gfx', title: 'Graphics engineer, WebGL', team: 'Engineering', location: 'Remote' },
  { id: 'dx', title: 'Developer advocate', team: 'Community', location: 'Remote (Americas)' },
  { id: 'design', title: 'Product designer, motion', team: 'Design', location: 'Lisbon or remote', isNew: true },
  { id: 'writer', title: 'Technical writer', team: 'Community', location: 'Remote', type: 'Contract' },
]
export const episodes: Episode[] = [
  { id: 'e42', number: 42, title: 'What a good spring feels like', text: 'Stiffness, damping and the moment a UI feels alive, with the designer behind three of our favourite apps.', minutes: 48, date: 'Dec 5', hue: 285, image: photo(Q.micGlow, 640, 640) },
  { id: 'e41', number: 41, title: 'Shipping to six frameworks', text: '', minutes: 36, date: 'Nov 28', hue: 200, image: photo(Q.micStudio, 320, 320) },
  { id: 'e40', number: 40, title: 'Reduced motion, honestly', text: '', minutes: 41, date: 'Nov 21', hue: 150, image: photo(Q.micBoom, 320, 320) },
  { id: 'e39', number: 39, title: 'WebGL on a budget', text: '', minutes: 52, date: 'Nov 14', hue: 30, image: photo(Q.micDesk, 320, 320) },
]
export const resources: Resource[] = [
  { id: 'r1', title: 'Theming uispace with tokens', text: 'Colours, radius and type in twelve variables.', kind: 'Guide', minutes: 8, image: photo(Q.swatches, 640, 400) },
  { id: 'r2', title: 'Springs from scratch', text: 'A recorded workshop on physics-based motion.', kind: 'Video', minutes: 42, image: photo(Q.studioDesk, 640, 400) },
  { id: 'r3', title: 'SaaS landing starter', text: 'A whole page built from blocks, ready to fork.', kind: 'Template', image: photo(Q.monitors, 640, 400) },
  { id: 'r4', title: 'Gestures that feel native', text: 'Drag, flick and rubber-banding, step by step.', kind: 'Guide', minutes: 11, image: photo(P.waves, 640, 400) },
  { id: 'r5', title: 'Motion in design reviews', text: 'How our team talks about timing and easing.', kind: 'Webinar', minutes: 55, image: photo(Q.designBook, 640, 400) },
  { id: 'r6', title: 'Dashboard starter', text: 'KPIs, charts and tables wired to sample data.', kind: 'Template', image: photo(Q.deskPlants, 640, 400) },
]
export const orders: Order[] = [
  { id: '3210', customer: 'Ada Lovelace', email: 'ada@northwind.io', total: 248, status: 'paid', date: '2026-12-09', items: ['Pro licence × 2', 'Figma kit'] },
  { id: '3209', customer: 'Kofi Mensah', email: 'kofi@studio.gh', total: 99, status: 'pending', date: '2026-12-09', items: ['Pro licence'] },
  { id: '3208', customer: 'Maya Chen', email: 'maya@hey.com', total: 1188, status: 'paid', date: '2026-12-08', items: ['Team plan, 5 seats (yearly)'] },
  { id: '3207', customer: 'Jonas Weber', email: 'jonas@weber.de', total: 99, status: 'refunded', date: '2026-12-07', items: ['Pro licence'] },
  { id: '3206', customer: 'Priya Nair', email: 'priya@acme.in', total: 49, status: 'failed', date: '2026-12-06', items: ['Figma kit'] },
]
export const activityFeed: Activity[] = [
  { id: 'a1', who: 'Maya Chen', action: 'deployed', target: 'site@a91f3c2', time: '2 min ago', kind: 'deploy', avatar: who('Maya Chen', 96) },
  { id: 'a2', who: 'Ada Lovelace', action: 'bought', target: 'Team plan', time: '8 min ago', kind: 'purchase', avatar: who('Ada Lovelace', 96) },
  { id: 'a3', who: 'Kofi Mensah', action: 'signed up from', target: 'Ghana', time: '12 min ago', kind: 'signup', avatar: who('Kofi Mensah', 96) },
  { id: 'a4', who: 'Priya Nair', action: 'commented on', target: 'Pricing page', time: '20 min ago', kind: 'comment', avatar: who('Priya Nair', 96) },
]
export const incomingActivity: Omit<Activity, 'id' | 'time'>[] = [
  { who: 'Lena Fischer', action: 'signed up from', target: 'Germany', kind: 'signup', avatar: who('Lena Fischer', 96) },
  { who: 'Tom Okafor', action: 'bought', target: 'Pro licence', kind: 'purchase', avatar: who('Tom Okafor', 96) },
  { who: 'Jonas Weber', action: 'deployed', target: 'api@4c0d81f', kind: 'deploy', avatar: who('Jonas Weber', 96) },
  { who: 'Status bot', action: 'flagged', target: 'slow webhooks', kind: 'alert' },
]
export const profile: Profile = { name: 'Ada Lovelace', username: 'ada', email: 'ada@northwind.io', avatar: who('Ada Lovelace', 240), bio: 'Head of Product at Northwind. Writes about motion and engines.', hue: 250 }
export const billingPlans: BillingPlan[] = [
  { id: 'free', name: 'Free', price: 0, text: 'Core components' },
  { id: 'pro', name: 'Pro', price: 12, text: 'Every block' },
  { id: 'team', name: 'Team', price: 39, text: '5 seats' },
]
export const invoices: Invoice[] = [
  { id: 'in-12', date: 'Dec 9, 2026', amount: 12, status: 'due' },
  { id: 'in-11', date: 'Nov 9, 2026', amount: 12, status: 'paid' },
  { id: 'in-10', date: 'Oct 9, 2026', amount: 12, status: 'paid' },
]
export const notifyEvents: NotifyEvent[] = [
  { id: 'mention', label: 'Mentions', text: 'Someone @-mentions you.' },
  { id: 'deploy', label: 'Deploys', text: 'A deploy finishes or fails.' },
  { id: 'billing', label: 'Billing', text: 'Receipts and failed payments.' },
  { id: 'digest', label: 'Weekly digest', text: 'What happened this week.' },
]
export const notifyValue: Record<string, string[]> = { mention: ['Email', 'Push'], deploy: ['Push'], billing: ['Email'], digest: ['Email'] }
import type { Mail } from '@uispace/core/blocks/inbox-split'
import type { Person } from '@uispace/core/blocks/team-members'
import type { Choice } from '@uispace/core/blocks/onboarding-welcome'
import type { ProductShade, ProductInfo } from '@uispace/core/blocks/product-detail'
import type { ShopItem } from '@uispace/core/blocks/product-grid'
import type { CheckoutLine, Delivery } from '@uispace/core/blocks/checkout-summary'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { ContactWay } from '@uispace/core/blocks/contact-split'
import type { StatusComponent, Incident, DayState } from '@uispace/core/blocks/status-page'

export const mails: Mail[] = [
  { id: 'm1', from: 'Maya Chen', email: 'maya@uispace.dev', subject: 'Sheet physics: ready for review', preview: 'I carried the release velocity into the spring, so a flick now keeps its speed…', body: 'Hi team,\n\nI carried the release velocity into the spring, so a flick now keeps its speed and a nudge settles gently. Reduced motion snaps without the bounce.\n\nCould someone try it on a phone before Friday?\n\nMaya', time: '9:41', unread: true, starred: true, label: 'Review', avatar: who('Maya Chen', 96) },
  { id: 'm2', from: 'Stripe', email: 'receipts@stripe.com', subject: 'Your payout of $4,210.00 is on its way', preview: 'Expected to arrive in your account on Dec 11.', time: '8:02', unread: true },
  { id: 'm3', from: 'Jonas Weber', email: 'jonas@uispace.dev', subject: 'Angular build is green again', preview: 'TS2742 is gone after exporting ./define from core. Thanks for the pointer!', time: 'Yesterday', avatar: who('Jonas Weber', 96) },
  { id: 'm4', from: 'Priya Nair', email: 'priya@acme.in', subject: 'Invoice question', preview: 'Could you resend November’s invoice with our VAT number on it?', time: 'Mon', label: 'Billing', avatar: who('Priya Nair', 96) },
]
export const teamPeople: Person[] = [
  { id: 'p1', name: 'Maya Chen', role: 'Founder, motion', bio: 'Spent a decade making phones feel physical. Thinks every spring should be tuned by hand.', location: 'Kuala Lumpur', hue: 280, avatar: who('Maya Chen', 96) },
  { id: 'p2', name: 'Jonas Weber', role: 'Engineering', bio: 'Owns the generator that turns one spec into six frameworks. Collects mechanical keyboards.', location: 'Berlin', hue: 200, avatar: who('Jonas Weber', 96) },
  { id: 'p3', name: 'Priya Nair', role: 'Design', bio: 'Draws the calm version of every component first. Runs the accessibility reviews.', location: 'Bengaluru', hue: 150, avatar: who('Priya Nair', 96) },
  { id: 'p4', name: 'Kofi Mensah', role: 'Developer relations', bio: 'Writes the guides and the workshops, and answers most of the questions on Discord.', location: 'Accra', hue: 30, avatar: who('Kofi Mensah', 96) },
]
export const onboardRoles: Choice[] = [
  { id: 'dev', label: 'Developer', emoji: '💻' }, { id: 'design', label: 'Designer', emoji: '🎨' }, { id: 'pm', label: 'Product', emoji: '🧭' }, { id: 'founder', label: 'Founder', emoji: '🚀' },
]
export const onboardInterests: Choice[] = [
  { id: 'landing', label: 'Landing pages' }, { id: 'dash', label: 'Dashboards' }, { id: 'shop', label: 'Online shop' }, { id: 'app', label: 'Mobile web app' }, { id: 'docs', label: 'Docs site' }, { id: 'games', label: 'Playful toys' },
]
export const productShades: ProductShade[] = [
  { name: 'Lime', hue: 120, images: [photo(Q.sneakerLime, 900, 900), zoom(Q.sneakerLime, 900, 900, 1.6, 0.5, 0.3), zoom(Q.sneakerLime, 900, 900, 1.8, 0.5, 0.75), zoom(Q.sneakerLime, 900, 900, 2.6, 0.4, 0.5)] },
  { name: 'Ember', hue: 25, images: [photo(P.sneakerRed, 900, 900), zoom(P.sneakerRed, 900, 900, 1.6, 0.5, 0.3), zoom(P.sneakerRed, 900, 900, 1.8, 0.5, 0.75), zoom(P.sneakerRed, 900, 900, 2.6, 0.4, 0.5)] },
  { name: 'Graphite', hue: 250, images: [photo(Q.sneakerDark, 900, 900), zoom(Q.sneakerDark, 900, 900, 1.6, 0.5, 0.3), zoom(Q.sneakerDark, 900, 900, 1.8, 0.5, 0.75), zoom(Q.sneakerDark, 900, 900, 2.6, 0.4, 0.5)] },
  { name: 'Sorbet', hue: 310, images: [photo(P.sneakerPastel, 900, 900), zoom(P.sneakerPastel, 900, 900, 1.6, 0.5, 0.3), zoom(P.sneakerPastel, 900, 900, 1.8, 0.5, 0.75), zoom(P.sneakerPastel, 900, 900, 2.6, 0.4, 0.5)] },
]
export const productInfo: ProductInfo[] = [
  { id: 'fit', title: 'Fit and sizing', text: 'True to size with a roomy toe box. Between sizes? Go up half a size for long runs.' },
  { id: 'ship', title: 'Shipping and returns', text: 'Free shipping over $100. Returns are free within 60 days, even if you have run in them.' },
]
export const shopItems: ShopItem[] = [
  { id: 's1', name: 'Trail Runner 2', price: 128, category: 'Shoes', hue: 25, badge: 'New', rating: 4.7, image: photo(P.sneakerRed, 640, 800) },
  { id: 's2', name: 'Merino crew socks', price: 18, category: 'Accessories', hue: 25, rating: 4.9, image: photo(Q.socks, 640, 800) },
  { id: 's3', name: 'Field jacket', price: 189, category: 'Outerwear', hue: 230, rating: 4.5, image: photo(Q.jacket, 640, 800) },
  { id: 's4', name: 'Field cap', price: 32, category: 'Accessories', hue: 60, image: photo(Q.cap, 640, 800) },
  { id: 's5', name: 'Rain shell', price: 145, category: 'Outerwear', hue: 200, badge: '−20%', image: photo(Q.shell, 640, 800) },
  { id: 's6', name: 'Road Runner', price: 115, category: 'Shoes', hue: 310, rating: 4.4, image: photo(Q.sneakerLime, 640, 800) },
]
export const checkoutLines: CheckoutLine[] = [
  { id: 'c1', name: 'Trail Runner 2', variant: 'Ember · 9', price: 128, qty: 1, hue: 150, image: photo(P.sneakerRed, 120, 120) },
  { id: 'c2', name: 'Merino crew socks', variant: 'Pack of 3', price: 18, qty: 2, hue: 25, image: photo(Q.socks, 120, 120) },
]
export const deliveries: Delivery[] = [
  { id: 'std', label: 'Standard', days: 'Thu, Dec 17', price: 0 },
  { id: 'exp', label: 'Express', days: 'Tomorrow', price: 12 },
  { id: 'pick', label: 'Pick up in store', days: 'Today after 4pm', price: 0 },
]
export const newsletterColumns: FooterColumn[] = [
  { id: 'product', title: 'Product', links: ['Components', 'Blocks', 'Templates', 'Pricing'] },
  { id: 'learn', title: 'Learn', links: ['Docs', 'Guides', 'Blog', 'Changelog'] },
  { id: 'company', title: 'Company', links: ['About', 'Careers', 'Contact', 'Status'] },
]
export const megaMenus: MegaMenu[] = [
  { id: 'product', label: 'Product', items: [
    { id: 'components', title: 'Components', text: '240+ motion-first pieces', hue: 265 },
    { id: 'blocks', title: 'Blocks', text: 'Whole sections, ready to drop in', hue: 200 },
    { id: 'templates', title: 'Templates', text: 'Full pages built from blocks', hue: 150 },
    { id: 'webgl', title: 'Charts', text: 'Animated, keyboard-ready charts', hue: 320 },
  ] },
  { id: 'resources', label: 'Resources', items: [
    { id: 'docs', title: 'Docs', text: 'Install, theme, extend', hue: 40 },
    { id: 'guides', title: 'Guides', text: 'Springs, gestures and more', hue: 180 },
    { id: 'changelog', title: 'Changelog', text: 'What shipped this week', hue: 100 },
  ] },
]
export const contactWays: ContactWay[] = [
  { id: 'email', label: 'Email', value: 'hello@uispace.dev' },
  { id: 'office', label: 'Office', value: 'Level 12, Menara Uispace, Kuala Lumpur' },
  { id: 'hours', label: 'Hours', value: 'Mon–Fri, 9am–6pm MYT' },
]
const sday = (bad: number[] = [], down: number[] = [], none = 0): DayState[] => Array.from({ length: 60 }, (_, i) => (i < none ? 'none' : down.includes(i) ? 'down' : bad.includes(i) ? 'degraded' : 'up'))
export const statusComponents: StatusComponent[] = [
  { id: 'site', name: 'Website', state: 'operational', days: sday([14]) },
  { id: 'api', name: 'Registry API', state: 'operational', days: sday([], [41]) },
  { id: 'cdn', name: 'CDN', state: 'degraded', days: sday([58, 59], [], 8) },
]
export const incidents: Incident[] = [
  { id: 'i1', title: 'Slow downloads from the CDN in Asia', date: 'Dec 9, 2026', updates: [
    { id: 'u3', time: '10:42 UTC', state: 'monitoring', text: 'Traffic has been moved to a healthy region. Speeds are back to normal; we are watching closely.' },
    { id: 'u2', time: '10:05 UTC', state: 'identified', text: 'One edge region is dropping connections. Rerouting traffic now.' },
    { id: 'u1', time: '09:51 UTC', state: 'investigating', text: 'We are looking into reports of slow component downloads.' },
  ] },
  { id: 'i2', title: 'Registry API returned errors', date: 'Nov 28, 2026', updates: [
    { id: 'v2', time: '16:20 UTC', state: 'resolved', text: 'A bad deploy was rolled back. All requests succeed again.' },
    { id: 'v1', time: '16:02 UTC', state: 'investigating', text: 'Some API requests are failing with 500 errors.' },
  ] },
]

import { LOADERS, type LoaderVariant } from '@uispace/core/loader'

export const LOADER_CYCLE = Object.keys(LOADERS) as LoaderVariant[]

// ---------------------------------------------------------------- variants (registry/docs/variants.mjs)
export const agendaFriday: AgendaEvent[] = [
  { id: 'f1', title: 'Planning', start: '09:30', end: '10:30', where: 'Room 2', tone: 'blue' },
  { id: 'f2', title: 'Focus time', start: '11:00', end: '13:00', tone: 'green' },
  { id: 'f3', title: 'Customer call', start: '14:00', end: '14:45', where: 'Zoom', tone: 'violet' },
]
export const browserTabsMany: BrowserTab[] = [
  ...browserTabs,
  { id: 't4', title: 'anime.js documentation', url: 'animejs.com/documentation' },
  { id: 't5', title: 'MDN: prefers-reduced-motion', url: 'developer.mozilla.org' },
  { id: 't6', title: 'Inbox (4)', url: 'mail.tally.studio' },
]
export const paletteSorbet: Swatch[] = [{ name: 'Peach', value: '#ffb4a2' }, { name: 'Blush', value: '#e5989b' }, { name: 'Lilac', value: '#b5838d' }, { name: 'Mint', value: '#b8e0d2' }, { name: 'Butter', value: '#fbe7a1' }]
export const paletteGraphite: Swatch[] = [{ name: 'Ink', value: '#111214' }, { name: 'Lead', value: '#3a3d42' }, { name: 'Ash', value: '#7a7f87' }, { name: 'Fog', value: '#c9cdd2' }, { name: 'Paper', value: '#f4f5f6' }]
export const threadSolo: ThreadComment[] = [{ id: 's1', author: 'Kofi Mensah', avatar: who('Kofi Mensah', 72), text: 'Can we get the same fling on the swipe deck?', time: '35m', likes: 3 }]
export const stagesGreen: Stage[] = [{ id: 'clone', name: 'Clone', seconds: 2 }, { id: 'install', name: 'Install', seconds: 5 }, { id: 'build', name: 'Build', seconds: 8 }, { id: 'test', name: 'Test', seconds: 6 }, { id: 'deploy', name: 'Deploy', seconds: 3 }]
export const peersCrowd: Peer[] = [...peers, { id: 'p4', name: 'Jonas', hue: 220 }, { id: 'p5', name: 'Ines', hue: 100 }]
export const noticesRead: Notice[] = notices.map((n) => ({ ...n, unread: false }))
export const onboardingFresh: OnboardingTask[] = onboarding.map((t) => ({ ...t, done: false }))
export const onboardingNearly: OnboardingTask[] = onboarding.map((t, i) => ({ ...t, done: i < 3 }))
export const usageHigh: Usage[] = [
  { id: 'req', label: 'API requests', used: 96400, limit: 100000 },
  { id: 'seats', label: 'Seats', used: 3, limit: 3 },
  { id: 'storage', label: 'Storage', used: 4.6, limit: 5, unit: 'GB' },
]
export const servicesGood: Service[] = [
  { id: 'api', name: 'API', days: days(0) },
  { id: 'dash', name: 'Dashboard', days: days(0) },
  { id: 'cdn', name: 'CDN', days: days(0) },
]
export const reactionsBusy: Reaction[] = [
  { emoji: '❤️', label: 'Love', count: 48, mine: true },
  { emoji: '😂', label: 'Laugh', count: 21 },
  { emoji: '🎉', label: 'Party', count: 12 },
  { emoji: '🔥', label: 'Fire', count: 9 },
  { emoji: '👏', label: 'Clap', count: 4 },
]
export const forecastSun: WeatherHour[] = [
  { time: 'Now', temp: 31, sky: 'sun' }, { time: '2 PM', temp: 32, sky: 'sun' }, { time: '3 PM', temp: 33, sky: 'sun' },
  { time: '4 PM', temp: 31, sky: 'cloud' }, { time: '5 PM', temp: 29, sky: 'storm' }, { time: '6 PM', temp: 27, sky: 'rain' },
]
export const forecastSnow: WeatherHour[] = [
  { time: 'Now', temp: -2, sky: 'snow' }, { time: '2 PM', temp: -1, sky: 'snow' }, { time: '3 PM', temp: 0, sky: 'cloud' },
  { time: '4 PM', temp: -1, sky: 'cloud' }, { time: '5 PM', temp: -3, sky: 'snow' }, { time: '6 PM', temp: -4, sky: 'snow' },
]
export const devices = [{ label: 'Mobile', value: 5820 }, { label: 'Desktop', value: 3940 }, { label: 'Tablet', value: 610 }]
export const plansRevenue = [{ label: 'Team', value: 18400, detail: '212 seats' }, { label: 'Pro', value: 12960, detail: '648 seats' }, { label: 'Enterprise', value: 9800, detail: '2 contracts' }, { label: 'Starter', value: 2140 }]
export const beamFromMore = [...beamFrom, { id: 'qwik', label: 'Qwik', icon: 'Q' }]
export const shortThought = 'Two lines of reasoning: check the spec, then the adapters.'
export const cssSample = `@layer uispace {
  [data-slot="button"] {
    border-radius: var(--ui-radius);
    transition: scale 200ms var(--us-spring);
  }
  [data-slot="button"]:active {
    scale: 0.96;
  }
}`
export const terminalError = [
  { id: 'e1', kind: 'command' as const, text: 'pnpm build' },
  { id: 'e2', kind: 'output' as const, text: 'vite v8.0.1 building for production…' },
  { id: 'e3', kind: 'output' as const, text: '✗ src/main.ts(12,3): Cannot find name "spring".' },
  { id: 'e4', kind: 'command' as const, text: 'pnpm add animejs' },
  { id: 'e5', kind: 'success' as const, text: '✓ Built in 2.4s' },
]
export const pinItemsUnpinned = pinItems.map((p) => ({ ...p, pinned: false }))
export const todosDone = todos.map((t) => ({ ...t, done: true }))
export const actionsMore = [...actions, { id: 'event', label: 'Event', icon: '◷' }, { id: 'task', label: 'Task', icon: '✓' }]
export const tagsList = ['Springs', 'Gestures', 'Reduced motion', 'Six frameworks', 'One theme', 'Real-mouse tests', 'Open source']
export const editableLong = 'Quarterly planning — motion, docs and the Angular adapter'
/** Faces for the waitlist's "joined by" row. */
export const waitlistFaces = ['Maya Chen', 'Jonas Weber', 'Priya Nair', 'Kofi Mensah', 'Ada Lovelace'].map((n) => who(n, 96) as string)

// ---------------------------------------------------------------- Composed blocks
import type { OverviewRange } from '@uispace/core/blocks/dashboard-overview'
import type { GoalItem } from '@uispace/core/blocks/dashboard-goals'
import type { ReviewItem } from '@uispace/core/blocks/product-reviews'
import type { PlayerEpisode } from '@uispace/core/blocks/podcast-player'
import type { GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
import type { CityWeather } from '@uispace/core/blocks/weather-board'
import type { LogLine as IncidentLine } from '@uispace/core/log-viewer'
import type { SettingsGroup as SecurityGroup } from '@uispace/core/settings-list'

const rangeRows = (n: number, scale: number) => trafficRows.slice(-n).map((r) => ({ label: r.label, values: Object.fromEntries(Object.entries(r.values).map(([k, v]) => [k, Math.round(v * scale)])) }))
export const overviewRanges: OverviewRange[] = [
  { id: 'month', label: 'Month', series: trafficSeries, rows: rangeRows(6, 0.25), pages: topPages.slice(0, 5).map((p) => ({ ...p, value: Math.round(p.value * 0.3) })), stats: [
    { id: 'visitors', label: 'Visitors', value: 18420, previous: 16210, points: [12, 14, 13, 16, 15, 18, 19] },
    { id: 'revenue', label: 'Revenue', value: 12840, previous: 11920, format: 'currency', points: [8, 9, 9, 10, 11, 12, 13] },
    { id: 'bounce', label: 'Bounce rate', value: 38.2, previous: 41.5, format: 'percent', better: 'down', points: [44, 43, 42, 41, 40, 39, 38] },
  ] },
  { id: 'quarter', label: 'Quarter', series: trafficSeries, rows: rangeRows(9, 0.8), pages: topPages.slice(0, 5), stats: [
    { id: 'visitors', label: 'Visitors', value: 61200, previous: 49800, points: [30, 34, 38, 41, 45, 52, 61] },
    { id: 'revenue', label: 'Revenue', value: 41380, previous: 36700, format: 'currency', points: [28, 30, 31, 34, 36, 39, 41] },
    { id: 'bounce', label: 'Bounce rate', value: 39.6, previous: 40.1, format: 'percent', better: 'down', points: [42, 41, 41, 40, 40, 39, 39] },
  ] },
  { id: 'year', label: 'Year', series: trafficSeries, rows: trafficRows, pages: topPages.slice(0, 5).map((p) => ({ ...p, value: p.value * 4 })), stats: [
    { id: 'visitors', label: 'Visitors', value: 228400, previous: 141900, points: [9, 12, 14, 15, 18, 20, 23] },
    { id: 'revenue', label: 'Revenue', value: 152300, previous: 98200, format: 'currency', points: [6, 8, 9, 11, 12, 14, 15] },
    { id: 'bounce', label: 'Bounce rate', value: 40.4, previous: 46.8, format: 'percent', better: 'down', points: [48, 47, 45, 44, 42, 41, 40] },
  ] },
]
export const latency = ['00', '03', '06', '09', '12', '15', '18', '21'].map((h, i) => ({ label: `${h}:00`, value: Math.round(118 + Math.sin(i * 0.9) * 26 + (i === 4 ? 70 : 0)) }))
export const signupSources = [{ label: 'Search', value: 1210 }, { label: 'Social', value: 640 }, { label: 'Referral', value: 420 }, { label: 'Direct', value: 330 }]
export const languages = [{ label: 'TypeScript', value: 512 }, { label: 'CSS', value: 188 }, { label: 'Vue', value: 96 }, { label: 'Svelte', value: 61 }, { label: 'Shell', value: 23 }]
export const quarterGoals: GoalItem[] = [
  { id: 'mrr', label: 'Monthly revenue', value: 48200, target: 60000, unit: ' $' },
  { id: 'users', label: 'Active users', value: 12840, target: 12000 },
  { id: 'nps', label: 'NPS', value: 54, target: 60 },
  { id: 'docs', label: 'Docs pages', value: 41, target: 80 },
]
export const securityGroups: SecurityGroup[] = [
  { id: 'signin', label: 'Sign-in', items: [
    { id: 'passkey', label: 'Passkeys', text: 'Sign in with Face ID or a security key.', kind: 'switch', value: true },
    { id: 'alerts', label: 'New device alerts', text: 'Email me when a new device signs in.', kind: 'switch', value: true },
    { id: 'timeout', label: 'Sign out after', kind: 'choice', value: '30 days', options: ['1 day', '30 days', 'Never'] },
  ] },
]
export const assistantReplies = [
  'Every component keeps its behaviour in one controller in @uispace/core; the six adapters only mount it. See the first source.',
  'Yes — reduced motion is respected everywhere: springs settle at once and nothing loops.',
  'You can restyle anything through data-slot attributes and the theme’s CSS variables.',
]
export const researchAnswer = 'Put the behaviour in one framework-free controller and generate thin adapters from a single spec: each framework mounts the same controller, so a fix lands everywhere at once, and the tests drive every adapter with a real mouse.'
export const fileContents: Record<string, string> = {
  button: `export function Button(props: { label: string }) {\n  return <button data-slot="button">{props.label}</button>\n}\n`,
  dialog: `import { Dialog } from '@ui-sdk/react'\n\nexport function Confirm() {\n  return <Dialog.Root>…</Dialog.Root>\n}\n`,
  deck: codeSample,
  main: `import './styles.css'\nimport { mount } from './app'\n\nmount(document.querySelector('#app')!)\n`,
  styles: `@import "@uispace/theme";\n\n:root {\n  --ui-radius: 10px;\n}\n`,
  favicon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">\n  <rect width="32" height="32" rx="8" fill="#0b7285"/>\n</svg>\n`,
  pkg: `{\n  "name": "my-app",\n  "dependencies": {\n    "@uispace/core": "^1.0.0",\n    "@uispace/theme": "^1.0.0"\n  }\n}\n`,
  readme: `# My app\n\nBuilt with uispace.\n`,
}
export const incidentSteps = [{ id: 'investigating', label: 'Investigating' }, { id: 'identified', label: 'Identified' }, { id: 'monitoring', label: 'Monitoring' }, { id: 'resolved', label: 'Resolved' }]
export const incidentLines: IncidentLine[] = [
  { id: 'i1', time: '09:12:04', level: 'error', text: '5xx rate above 4% on api.eu-west' },
  { id: 'i2', time: '09:14:31', level: 'warn', text: 'Paged on-call: Jonas Weber' },
  { id: 'i3', time: '09:21:10', level: 'info', text: 'Cause found: connection pool exhausted after deploy 4c0d81f' },
]
export const incidentUpdates = ['Rolled back 4c0d81f; error rate falling', 'Error rate back under 0.1% for 30 minutes']
export const incidentResponders = ['Jonas Weber', 'Priya Nair', 'Kofi Mensah'].map((n, i) => ({ id: `r${i}`, name: n, src: who(n, 96) }))
export const boardPeople = ['Maya Chen', 'Jonas Weber', 'Priya Nair', 'Kofi Mensah', 'Ada Lovelace'].map((n, i) => ({ id: `p${i}`, name: n, src: who(n, 96) }))
export const plannerDays: Record<string, AgendaEvent[]> = {
  '2026-12-14': [{ id: 'a', title: 'Planning', start: '09:30', end: '10:30', where: 'Room 2', tone: 'violet' }, { id: 'b', title: '1:1 with Priya', start: '14:00', end: '14:30', tone: 'green' }],
  '2026-12-15': [{ id: 'c', title: 'Design review', start: '10:00', end: '11:30', where: 'Figma', tone: 'blue' }, { id: 'd', title: 'Lunch with Kofi', start: '12:30', end: '13:30', tone: 'amber' }, { id: 'e', title: 'Ship 1.0 notes', start: '15:00', end: '16:30', tone: 'rose' }],
  '2026-12-17': [{ id: 'f', title: 'Customer call', start: '11:00', end: '11:45', where: 'Zoom', tone: 'blue' }],
  '2026-12-18': [{ id: 'g', title: 'Demo day', start: '16:00', end: '17:30', where: 'Main hall', tone: 'violet' }],
}
export const postImage = photo(P.kyoto, 1200, 700)
export const postAvatar = who('Maya Chen', 96) as string
export const reviewItems: ReviewItem[] = [
  { id: 'r1', name: 'Tomás Rivera', rating: 5, title: 'Light and fast', text: 'Ran a half marathon in them the week they arrived. No break-in needed.', date: 'Nov 30', avatar: who('Tomás Rivera', 96) },
  { id: 'r2', name: 'Aisha Bello', rating: 5, title: 'My new daily pair', text: 'Comfortable all day on my feet at work, and they still look new.', date: 'Nov 22', avatar: who('Aisha Bello', 96) },
  { id: 'r3', name: 'Leo Martin', rating: 4, title: 'Runs a little small', text: 'Great grip on wet trails. Go half a size up.', date: 'Nov 18', avatar: who('Leo Martin', 96) },
  { id: 'r4', name: 'Hana Sato', rating: 4, title: 'Good, not perfect', text: 'Love the cushioning; the laces are too short.', date: 'Nov 9', avatar: who('Hana Sato', 96) },
  { id: 'r5', name: 'Sam Okafor', rating: 3, title: 'Fine for short runs', text: 'Past 15 km my arches start to complain.', date: 'Oct 28', avatar: who('Sam Okafor', 96) },
  { id: 'r6', name: 'Elena Rossi', rating: 2, title: 'Colour faded', text: 'The red went pink after a few washes.', date: 'Oct 12', avatar: who('Elena Rossi', 96) },
]
export const playerEpisodes: PlayerEpisode[] = episodes.map((e) => ({ id: e.id, number: e.number, title: e.title, minutes: e.minutes, date: e.date, image: e.image }))
export const galleryItems: GalleryItem[] = [
  { id: 'kyoto', title: 'Kyoto', image: photo(P.kyoto, 480, 480), color: 'oklch(0.6 0.12 30)', meta: 'April', text: 'Lanterns at dusk in Higashiyama, the day before the rain.' },
  { id: 'fuji', title: 'Fuji', image: photo(P.fuji, 480, 480), color: 'oklch(0.6 0.1 240)', meta: 'April', text: 'The mountain came out of the clouds for ten minutes.' },
  { id: 'lisbon', title: 'Lisbon', image: photo(P.lisbon, 480, 480), color: 'oklch(0.7 0.12 70)', meta: 'June', text: 'Tram 28 at seven in the morning, before the crowds.' },
  { id: 'vik', title: 'Vík', image: photo(P.vik, 480, 480), color: 'oklch(0.5 0.05 220)', meta: 'August', text: 'Black sand and a church on the hill.' },
  { id: 'dunes', title: 'Erg Chebbi', image: photo(P.dunes, 480, 480), color: 'oklch(0.7 0.13 60)', meta: 'October', text: 'Up at four to walk the dunes before the heat.' },
  { id: 'aurora', title: 'Tromsø', image: photo(P.aurora, 480, 480), color: 'oklch(0.5 0.12 160)', meta: 'December', text: 'The lights arrived at 1 a.m. and stayed for an hour.' },
]
export const docBody = [
  'We ship 1.0 on January 20. Everything below is what stands between us and that date.',
  'Docs: every component page needs its anatomy and two extra demos. Blocks need screenshots in light and dark.',
  'Launch: a post, a short video and a thread. Templates go live behind the Pro flag a week later.',
]
export const studioColors = [{ name: 'Ink', value: '#1f1b1a' }, { name: 'Rose', value: '#df6aa6' }, { name: 'Sky', value: '#6ea8de' }]
export const weatherCities: CityWeather[] = [
  { id: 'kl', city: 'Kuala Lumpur', temp: 31, sky: 'storm', high: 33, low: 25, hours: [{ time: 'Now', temp: 31, sky: 'cloud' }, { time: '2 PM', temp: 32, sky: 'cloud' }, { time: '3 PM', temp: 30, sky: 'storm' }, { time: '4 PM', temp: 27, sky: 'storm' }, { time: '5 PM', temp: 27, sky: 'rain' }, { time: '6 PM', temp: 26, sky: 'cloud' }], summary: 'Afternoon storms, as usual.' },
  { id: 'lisbon', city: 'Lisbon', temp: 16, sky: 'sun', high: 17, low: 10, hours: [{ time: 'Now', temp: 16, sky: 'sun' }, { time: '2 PM', temp: 17, sky: 'sun' }, { time: '3 PM', temp: 17, sky: 'sun' }, { time: '4 PM', temp: 16, sky: 'cloud' }, { time: '5 PM', temp: 14, sky: 'cloud' }, { time: '6 PM', temp: 12, sky: 'cloud' }], summary: 'Clear until the evening.' },
  { id: 'berlin', city: 'Berlin', temp: 2, sky: 'snow', high: 3, low: -2, hours: [{ time: 'Now', temp: 2, sky: 'snow' }, { time: '2 PM', temp: 3, sky: 'snow' }, { time: '3 PM', temp: 2, sky: 'cloud' }, { time: '4 PM', temp: 1, sky: 'cloud' }, { time: '5 PM', temp: 0, sky: 'snow' }, { time: '6 PM', temp: -1, sky: 'snow' }], summary: 'Light snow on and off.' },
]

// ---------------------------------------------------------------- Composed blocks, set two
import type { MixView } from '@uispace/core/blocks/revenue-mix'
import type { SkillPerson } from '@uispace/core/blocks/team-skills'
import type { Deal } from '@uispace/core/blocks/deals-pipeline'
import type { RingDay } from '@uispace/core/blocks/activity-rings'
import type { Rep } from '@uispace/core/blocks/sales-leaderboard'
import type { OrderRow } from '@uispace/core/blocks/orders-table'
import type { Habit } from '@uispace/core/blocks/habit-tracker'
import type { Endpoint } from '@uispace/core/blocks/api-explorer'
import type { PreviewPage } from '@uispace/core/blocks/site-preview'
import type { Integration } from '@uispace/core/blocks/integration-hub'
import type { Lesson } from '@uispace/core/blocks/video-course'
import type { DocPage } from '@uispace/core/blocks/docs-navigator'
import type { LimelightFeature } from '@uispace/core/blocks/features-limelight'
import type { InvoiceLine } from '@uispace/core/blocks/invoice-card'
import type { FeedItem } from '@uispace/core/blocks/activity-feed'

const MONTHS6 = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const mixViews: MixView[] = [
  { id: 'product', label: 'By product', total: 1520000, slices: [{ label: 'Pro', value: 820 }, { label: 'Team', value: 460 }, { label: 'Templates', value: 160 }, { label: 'Support', value: 80 }],
    series: [{ id: 'pro', label: 'Pro' }, { id: 'team', label: 'Team' }, { id: 'tpl', label: 'Templates' }],
    rows: MONTHS6.map((label, i) => ({ label, values: { pro: 100 + i * 14, team: 52 + i * 11, tpl: 18 + (i % 3) * 6 } })) },
  { id: 'region', label: 'By region', total: 1520000, slices: [{ label: 'Europe', value: 610 }, { label: 'Americas', value: 540 }, { label: 'Asia', value: 290 }, { label: 'Other', value: 80 }],
    series: [{ id: 'eu', label: 'Europe' }, { id: 'am', label: 'Americas' }, { id: 'as', label: 'Asia' }],
    rows: MONTHS6.map((label, i) => ({ label, values: { eu: 80 + i * 12, am: 70 + i * 10, as: 30 + i * 9 } })) },
  { id: 'channel', label: 'By channel', total: 1520000, slices: [{ label: 'Self-serve', value: 940 }, { label: 'Sales', value: 430 }, { label: 'Partners', value: 150 }],
    series: [{ id: 'self', label: 'Self-serve' }, { id: 'sales', label: 'Sales' }],
    rows: MONTHS6.map((label, i) => ({ label, values: { self: 120 + i * 18, sales: 60 + i * 8 } })) },
]
export const skillNames = ['Speed', 'Quality', 'Design', 'Testing', 'Docs', 'Mentoring']
export const skillPeople: SkillPerson[] = [
  { id: 'maya', name: 'Maya Chen', role: 'Design engineer', avatar: who('Maya Chen', 96), skills: { Speed: 82, Quality: 88, Design: 96, Testing: 64, Docs: 70, Mentoring: 78 } },
  { id: 'jonas', name: 'Jonas Weber', role: 'Engineering', avatar: who('Jonas Weber', 96), skills: { Speed: 90, Quality: 84, Design: 52, Testing: 92, Docs: 66, Mentoring: 60 } },
  { id: 'priya', name: 'Priya Nair', role: 'Accessibility', avatar: who('Priya Nair', 96), skills: { Speed: 70, Quality: 94, Design: 74, Testing: 88, Docs: 92, Mentoring: 86 } },
  { id: 'kofi', name: 'Kofi Mensah', role: 'Developer relations', avatar: who('Kofi Mensah', 96), skills: { Speed: 76, Quality: 72, Design: 68, Testing: 58, Docs: 96, Mentoring: 94 } },
]
const OWNERS = ['Maya Chen', 'Jonas Weber', 'Priya Nair', 'Kofi Mensah']
const DEALNAMES = ['Northwind', 'Lumen', 'Kite', 'Orbit', 'Paperplane', 'Quanta', 'Hexa', 'Driftwood', 'Solace', 'Vela', 'Monarch', 'Arcadia', 'Fieldnote', 'Kettle', 'Tally', 'Beacon', 'Groove', 'Stride']
export const deals: Deal[] = DEALNAMES.map((name, i) => ({ id: `d${i}`, name, owner: OWNERS[i % 4], value: 4000 + ((i * 7919) % 46) * 1000, days: 6 + ((i * 37) % 80), won: i % 3 === 0 }))
export const ringDays: RingDay[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({ id: label.toLowerCase(), label, rings: [
  { label: 'Move', value: [420, 510, 380, 600, 560, 710, 640][i], max: 600 },
  { label: 'Exercise', value: [22, 35, 18, 41, 30, 52, 38][i], max: 30 },
  { label: 'Stand', value: [9, 11, 8, 12, 12, 10, 11][i], max: 12 },
] }))
export const salesPeriods = [{ id: 'q3', label: 'Q3' }, { id: 'q4', label: 'Q4' }, { id: 'year', label: 'Year' }]
export const salesReps: Rep[] = ['Maya Chen', 'Jonas Weber', 'Priya Nair', 'Kofi Mensah', 'Aisha Bello'].map((name, i) => ({ id: `rep${i}`, name, avatar: who(name, 96), sales: { q3: [84, 120, 96, 72, 64][i] * 1000, q4: [132, 98, 141, 88, 110][i] * 1000, year: [402, 388, 431, 296, 318][i] * 1000 } }))
export const orderRows: OrderRow[] = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Linus Torvalds', 'Margaret Hamilton', 'Dennis Ritchie', 'Barbara Liskov', 'Ken Thompson', 'Radia Perlman', 'Tim Berners-Lee'].map((customer, i) => ({ id: `#${1050 - i}`, customer, total: [128, 54, 312, 76, 199, 48, 230, 92, 165, 41][i], status: ['Paid', 'Shipped', 'Paid', 'Refunded', 'Shipped', 'Pending', 'Paid', 'Pending', 'Shipped', 'Paid'][i], date: `Dec ${11 - Math.floor(i / 2)}` }))
export const habits: Habit[] = [
  { id: 'read', label: 'Read 20 pages', icon: '📖', days: [true, true, false, true, true, false, false], history: [3, 4, 5, 4, 6, 5, 4] },
  { id: 'run', label: 'Run', icon: '🏃', days: [true, false, true, false, true, false, false], history: [2, 3, 2, 3, 3, 4, 3] },
  { id: 'water', label: '8 glasses of water', icon: '💧', days: [true, true, true, true, false, false, false], history: [5, 6, 6, 7, 6, 7, 6] },
  { id: 'ship', label: 'Ship something', icon: '🚀', days: [true, true, true, true, true, false, false], history: [4, 4, 5, 5, 6, 6, 5] },
]
export const endpoints: Endpoint[] = [
  { id: 'list', method: 'GET', path: '/components', label: 'List components', response: { data: [{ slug: 'swipe-deck', kind: 'motion', frameworks: 6 }, { slug: 'blossom-picker', kind: 'ui', frameworks: 6 }], next: '/components?page=2' } },
  { id: 'get', method: 'GET', path: '/components/swipe-deck', label: 'One component', response: { slug: 'swipe-deck', props: ['items'], events: ['swipe', 'undo'], size: { kb: 4.2, gzip: 1.6 } } },
  { id: 'stats', method: 'GET', path: '/stats', label: 'Usage stats', response: { installs: 182400, projects: 3120, topFramework: 'react', updated: '2026-12-11T09:00:00Z' } },
]
export const previewPages: PreviewPage[] = [
  { id: 'home', title: 'Kettle — Home', url: 'kettle.app', hue: 30, image: photo(Q.studioDesk, 900, 420), text: 'Brew better coffee at home. Recipes, timers and a scale that talks to your phone.' },
  { id: 'pricing', title: 'Pricing · Kettle', url: 'kettle.app/pricing', hue: 160, image: photo(Q.swatches, 900, 420), text: 'Free for one kettle. $4 a month for the whole kitchen.' },
  { id: 'blog', title: 'Journal · Kettle', url: 'kettle.app/journal', hue: 260, image: photo(P.dawn, 900, 420), text: 'Notes on water temperature, grind size and patience.' },
]
export const hubIntegrations: Integration[] = [
  { id: 'github', label: 'GitHub', icon: 'G', text: 'Deploy on every push', on: true },
  { id: 'slack', label: 'Slack', icon: 'S', text: 'Alerts in your channel', on: true },
  { id: 'linear', label: 'Linear', icon: 'L', text: 'Issues from errors' },
  { id: 'stripe', label: 'Stripe', icon: '$', text: 'Revenue on the dashboard' },
]
export const roadmapItems = [{ id: 'svelte5', label: 'Svelte 5 runes everywhere' }, { id: 'themes', label: 'Theme builder' }, { id: 'figma', label: 'Figma kit' }, { id: 'rn', label: 'React Native' }, { id: 'charts', label: 'More charts' }]
export const albums = [
  { id: 'a1', title: 'Night Swimming', subtitle: 'Lo Tide · 2026', image: photo(P.night, 640, 860) },
  { id: 'a2', title: 'Heatwave', subtitle: 'Sun Club · 2025', image: photo(P.dunes, 640, 860) },
  { id: 'a3', title: 'Moss', subtitle: 'Fern & Field · 2026', image: photo(P.moss, 640, 860) },
  { id: 'a4', title: 'Aurora', subtitle: 'Northbound · 2024', image: photo(P.aurora, 640, 860) },
  { id: 'a5', title: 'Frost', subtitle: 'Glass Animals of Oslo · 2026', image: photo(P.frost, 640, 860) },
]
export const lessons: Lesson[] = [
  { id: 'l1', title: 'Why springs', minutes: 6, done: true },
  { id: 'l2', title: 'Carrying velocity', minutes: 9, done: true },
  { id: 'l3', title: 'Gestures that feel native', minutes: 12 },
  { id: 'l4', title: 'Layout animation', minutes: 11 },
  { id: 'l5', title: 'Reduced motion', minutes: 7 },
  { id: 'l6', title: 'Shipping it', minutes: 8 },
]
export const coursePoster = photo(P.waves, 1200, 675)
export const contractTerms = [
  'Scope: design and build of the Northwind dashboard, as in the attached brief.',
  'Timeline: six weeks from the start date, with a review at the end of each sprint.',
  'Payment: 40% up front, 60% on delivery, invoices due within 14 days.',
  'Ownership: all code and designs pass to Northwind on final payment.',
]
export const feedbackTopics = [{ value: 'speed', label: 'Speed' }, { value: 'design', label: 'Design' }, { value: 'docs', label: 'Docs' }, { value: 'bugs', label: 'Bugs' }, { value: 'pricing', label: 'Pricing' }]
export const docGroups = [
  { id: 'start', label: 'Getting started', items: [{ id: 'intro', label: 'Introduction', icon: '◎' }, { id: 'install', label: 'Installation', icon: '⤓' }, { id: 'theming', label: 'Theming', icon: '◐' }] },
  { id: 'guides', label: 'Guides', items: [{ id: 'motion', label: 'Motion', icon: '∿' }, { id: 'a11y', label: 'Accessibility', icon: '♿' }] },
]
export const docPages: DocPage[] = [
  { id: 'intro', title: 'Introduction', section: 'Getting started', updated: new Date(Date.now() - 2 * 864e5).toISOString(), text: ['uispace is a set of motion-first components for six frameworks, sharing one behaviour core.', 'Every component is accessible by default and respects reduced motion.'] },
  { id: 'install', title: 'Installation', section: 'Getting started', updated: new Date(Date.now() - 5 * 36e5).toISOString(), text: ['Install the core and the theme, then the package for your framework.', 'Or copy any component with the CLI; it brings its own controller.'] },
  { id: 'theming', title: 'Theming', section: 'Getting started', updated: new Date(Date.now() - 9 * 864e5).toISOString(), text: ['Twelve CSS variables decide colour, radius and type.', 'Every part has a data-slot, so you can restyle anything in your own CSS.'] },
  { id: 'motion', title: 'Motion', section: 'Guides', updated: new Date(Date.now() - 864e5).toISOString(), text: ['Springs carry the velocity of your gesture.', 'Durations come from the spring, not the other way around.'] },
  { id: 'a11y', title: 'Accessibility', section: 'Guides', updated: new Date(Date.now() - 20 * 864e5).toISOString(), text: ['Keyboard first: every gesture has a key.', 'Tested with a real mouse and real keys in six frameworks.'] },
]
export const limelightFeatures: LimelightFeature[] = [
  { id: 'home', label: 'Home', icon: '⌂', title: 'A home that knows you', text: 'Your projects, your recent files and what changed since yesterday, in one calm screen.', image: photo(Q.deskPlants, 720, 480), points: ['Recent files', 'Activity since you left'] },
  { id: 'search', label: 'Search', icon: '⌕', title: 'Find anything in a keystroke', text: 'Search across files, people and settings. Results arrive as you type, ranked by what you use most.', image: photo(Q.monitors, 720, 480), points: ['Fuzzy matching', 'Keyboard only'] },
  { id: 'likes', label: 'Likes', icon: '♡', title: 'Keep what you love', text: 'Save components, colours and snippets to come back to, and share a collection with one link.', image: photo(Q.swatches, 720, 480), points: ['Collections', 'Share with a link'] },
  { id: 'profile', label: 'Profile', icon: '◯', title: 'You, at a glance', text: 'Your contributions, streaks and the things you made, on a page you can share.', image: photo(Q.studioDesk, 720, 480), points: ['Public page', 'Streaks'] },
]
export const releaseItems = [
  { id: 'tests', label: 'All tests green in six frameworks', done: true },
  { id: 'changelog', label: 'Changelog written' },
  { id: 'shots', label: 'Screenshots redrawn' },
  { id: 'docs', label: 'Docs reviewed' },
]
export const invoiceLines: InvoiceLine[] = [
  { id: 'i1', item: 'Design sprint', qty: 2, price: 3200 },
  { id: 'i2', item: 'Component build', qty: 18, price: 140 },
  { id: 'i3', item: 'Hosting (year)', qty: 1, price: 240 },
]
export const supportMessages = [{ id: 's1', from: 'them' as const, text: 'Hi! I’m Priya. How can we help today?', time: '10:02' }]
export const supportQuick = ['How do I change my plan?', 'Can I get an invoice?', 'Is there a student discount?']
export const supportAnswers: Record<string, string> = {
  'How do I change my plan?': 'Settings → Billing → Switch plan. The change applies straight away and we prorate the difference.',
  'Can I get an invoice?': 'Of course — every payment has one under Settings → Billing → Invoices.',
  'Is there a student discount?': 'Yes, 50% off Pro with a student email. Reply with yours and I’ll set it up.',
}
const ago = (m: number) => new Date(Date.now() - m * 6e4).toISOString()
export const feedItems: FeedItem[] = [
  { id: 'f1', who: 'Maya Chen', avatar: who('Maya Chen', 96), action: 'shipped', target: 'Blossom picker', at: ago(4), reactions: [{ emoji: '🎉', label: 'Party', count: 8 }, { emoji: '🔥', label: 'Fire', count: 3 }] },
  { id: 'f2', who: 'Jonas Weber', avatar: who('Jonas Weber', 96), action: 'merged', target: '#412 spring tuning', at: ago(32), reactions: [{ emoji: '👍', label: 'Thumbs up', count: 5 }] },
  { id: 'f3', who: 'Priya Nair', avatar: who('Priya Nair', 96), action: 'commented on', target: 'Reduced motion audit', at: ago(70), reactions: [{ emoji: '👀', label: 'Eyes', count: 2 }] },
  { id: 'f4', who: 'Kofi Mensah', avatar: who('Kofi Mensah', 96), action: 'published', target: 'Launch post draft', at: ago(180), reactions: [{ emoji: '❤️', label: 'Heart', count: 6 }] },
  { id: 'f5', who: 'Ada Lovelace', avatar: who('Ada Lovelace', 96), action: 'invited', target: '3 people to Northwind', at: ago(600), reactions: [] },
  { id: 'f6', who: 'Aisha Bello', avatar: who('Aisha Bello', 96), action: 'starred', target: 'uispace', at: ago(1500), reactions: [{ emoji: '⭐', label: 'Star', count: 1 }] },
]

// ---------------------------------------------------------------- charts, set two
export const bundleTree = [
  { label: 'Components', children: [{ label: 'Charts', value: 182 }, { label: 'Overlays', value: 96 }, { label: 'Forms', value: 124 }, { label: 'Navigation', value: 71 }, { label: 'Data', value: 88 }] },
  { label: 'Core', children: [{ label: 'Motion', value: 64 }, { label: 'Gestures', value: 48 }, { label: 'Store', value: 12 }, { label: 'Layout', value: 27 }] },
  { label: 'Theme', children: [{ label: 'Tokens', value: 22 }, { label: 'Blocks', value: 118 }, { label: 'Charts', value: 41 }] },
  { label: 'Vendor', children: [{ label: 'anime.js', value: 58 }, { label: 'UI SDK', value: 76 }] },
  { label: 'Assets', value: 34 },
]
export const shuffleTree = <T extends { value?: number; children?: T[] }>(nodes: T[]): T[] => nodes.map((n) => (n.children ? { ...n, children: shuffleTree(n.children) } : { ...n, value: Math.max(4, Math.round((n.value ?? 0) * (0.5 + Math.random()))) }))
export const spendTree = [
  { label: 'Engineering', children: [{ label: 'Salaries', children: [{ label: 'Platform', value: 420000 }, { label: 'Product', value: 380000 }] }, { label: 'Cloud', children: [{ label: 'Compute', value: 140000 }, { label: 'Storage', value: 60000 }] }, { label: 'Tools', value: 48000 }] },
  { label: 'Marketing', children: [{ label: 'Ads', children: [{ label: 'Search', value: 120000 }, { label: 'Social', value: 90000 }] }, { label: 'Events', value: 70000 }, { label: 'Content', value: 40000 }] },
  { label: 'Sales', children: [{ label: 'Team', value: 260000 }, { label: 'Travel', value: 45000 }] },
  { label: 'Operations', children: [{ label: 'Office', value: 110000 }, { label: 'Legal', value: 55000 }, { label: 'Finance', value: 65000 }] },
]
export const composedSeries = [{ id: 'revenue', label: 'Revenue', kind: 'bar' as const }, { id: 'costs', label: 'Costs', kind: 'bar' as const }, { id: 'margin', label: 'Profit', kind: 'line' as const }]
export const composedRows = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map((label, i) => {
  const revenue = Math.round(48 + i * 5 + Math.sin(i * 1.1) * 7)
  const costs = Math.round(30 + i * 2.2 + Math.cos(i * 0.8) * 5)
  return { label, values: { revenue, costs, margin: revenue - costs } }
})
export const trendSeries = [{ id: 'signups', label: 'Sign-ups', kind: 'area' as const }, { id: 'target', label: 'Target', kind: 'line' as const, dashed: true }, { id: 'paid', label: 'Paid', kind: 'bar' as const }]
export const trendRows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({ label, values: { signups: Math.round(320 + Math.sin(i * 0.9) * 90 + i * 22), target: 360 + i * 15, paid: Math.round(60 + Math.cos(i) * 18 + i * 6) } }))
export const profitBridge = [
  { label: 'Revenue', value: 480, total: true }, { label: 'Refunds', value: -36 }, { label: 'Net sales', total: true },
  { label: 'Costs', value: -142 }, { label: 'Payroll', value: -168 }, { label: 'Marketing', value: -54 },
  { label: 'Interest', value: 12 }, { label: 'Profit', total: true },
]
export const cashBridge = [{ label: 'Opening', value: 120, total: true }, { label: 'Sales', value: 86 }, { label: 'Wages', value: -64 }, { label: 'Rent', value: -18 }, { label: 'Refund', value: 9 }, { label: 'Closing', total: true }]
export const shuffleSteps = <T extends { value?: number; total?: boolean }>(steps: T[]) => steps.map((s) => (s.total ? s : { ...s, value: Math.round((s.value ?? 0) * (0.5 + Math.random())) }))
const candleStart = new Date(2026, 10, 2)
export const makeCandles = (n = 24, start = 142, seed = 1) => {
  let price = start
  let r = seed
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: n }, (_, i) => {
    const open = price
    const close = Math.max(5, open + (rand() - 0.47) * 7)
    const high = Math.max(open, close) + rand() * 3.2
    const low = Math.min(open, close) - rand() * 3.2
    price = close
    const day = new Date(candleStart.getTime() + i * 864e5)
    return { label: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), open: +open.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2), volume: Math.round(800000 + rand() * 2400000) }
  })
}
export const candles = makeCandles()
export const usd: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }
const spread = (n: number, mid: number, width: number, seed: number, outliers: number[] = []) => {
  let r = seed
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280)
  return [...Array.from({ length: n }, () => Math.round(mid + (rand() + rand() + rand() - 1.5) * width)), ...outliers]
}
export const responseTimes = [
  { label: 'Auth', values: spread(40, 120, 60, 3, [320]) },
  { label: 'Search', values: spread(40, 210, 110, 7, [520, 560]) },
  { label: 'Checkout', values: spread(40, 340, 90, 11) },
  { label: 'Upload', values: spread(40, 460, 180, 19, [40]) },
  { label: 'Feed', values: spread(40, 160, 70, 23) },
]
export const scoreBoxes = [
  { label: 'Design', min: 52, q1: 64, median: 72, q3: 81, max: 94 },
  { label: 'Code', min: 40, q1: 58, median: 69, q3: 77, max: 90 },
  { label: 'Writing', min: 35, q1: 49, median: 61, q3: 70, max: 88 },
]
export const shuffleGroups = <T extends { values?: number[] }>(groups: T[]) => groups.map((g) => ({ ...g, values: g.values?.map((v) => Math.round(v * (0.75 + Math.random() * 0.5))) }))
export const populationRows = ['80+', '70–79', '60–69', '50–59', '40–49', '30–39', '20–29', '10–19', '0–9'].map((label, i) => ({ label, left: Math.round(180 + i * 95 + Math.sin(i) * 40 - (i > 6 ? (i - 6) * 70 : 0)), right: Math.round(260 + i * 88 + Math.cos(i) * 35 - (i > 6 ? (i - 6) * 60 : 0)) }))
export const surveyRows = [
  { label: 'Speed', left: 18, right: 64 }, { label: 'Design', left: 12, right: 71 }, { label: 'Docs', left: 26, right: 48 }, { label: 'Price', left: 34, right: 39 }, { label: 'Support', left: 21, right: 55 },
]
export const shufflePairs = <T extends { left: number; right: number }>(rows: T[]) => rows.map((r) => ({ ...r, left: Math.max(1, Math.round(r.left * (0.6 + Math.random() * 0.8))), right: Math.max(1, Math.round(r.right * (0.6 + Math.random() * 0.8))) }))
export const temperatures = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, i) => {
  const mid = 12 - Math.cos((i / 12) * Math.PI * 2) * 10
  return { label, low: Math.round(mid - 5 - Math.sin(i) * 1.5), high: Math.round(mid + 6 + Math.cos(i * 1.3) * 1.5), value: Math.round(mid) }
})
export const salesForecast = Array.from({ length: 10 }, (_, i) => {
  const value = Math.round(1200 + i * 85 + Math.sin(i * 0.8) * 60)
  const w = 40 + i * 28
  return { label: `W${i + 1}`, low: value - w, high: value + w, value }
})
export const shuffleRanges = <T extends { low: number; high: number; value?: number }>(points: T[]) => points.map((p) => {
  const d = Math.round((Math.random() - 0.5) * (p.high - p.low))
  return { ...p, low: p.low + d, high: p.high + d + Math.round((Math.random() - 0.5) * 3), value: p.value != null ? p.value + d : undefined }
})
export const celsius: Intl.NumberFormatOptions = { style: 'unit', unit: 'celsius', maximumFractionDigits: 0 }
export const shuffleCandles = () => makeCandles(24, 120 + Math.random() * 60, Math.round(Math.random() * 1000))
export const kilobytes: Intl.NumberFormatOptions = { style: 'unit', unit: 'kilobyte', maximumFractionDigits: 0 }
export const usdCompact: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }
export const usdWhole: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }
export const millis: Intl.NumberFormatOptions = { style: 'unit', unit: 'millisecond', unitDisplay: 'narrow', maximumFractionDigits: 0 }
export const latencyZones = [{ to: 200, tone: 'good' as const }, { to: 300, tone: 'warn' as const }, { to: 400, tone: 'bad' as const }]
export const bandOnly = temperatures.map(({ label, low, high }) => ({ label, low, high }))
// Monthly sunspot numbers, 2008–2034: observed up to late 2026, then a forecast with bounds.
const SUN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const solarCycle = (t: number) => {
  // Two solar cycles: minima near 2008.9 and 2019.9, peaks near 2014.3 and 2025.0.
  const c = t < 2019.9 ? (t - 2008.9) / 11 : (t - 2019.9) / 11.2
  const peak = t < 2019.9 ? 118 : 160
  const p = Math.max(0, Math.min(1, c))
  return peak * Math.pow(Math.sin(Math.PI * Math.pow(p, 0.8)), 2.2) + 2
}
export const sunspotSeries = [
  { id: 'observed', label: 'Observed', kind: 'area' as const },
  { id: 'smoothed', label: '13-month smoothed', kind: 'line' as const },
  { id: 'predicted', label: 'Predicted', kind: 'line' as const, dashed: true, low: 'predictedLow', high: 'predictedHigh' },
]
export const sunspots = Array.from({ length: (2034 - 2008) * 12 }, (_, i) => {
  const year = 2008 + Math.floor(i / 12)
  const t = 2008 + i / 12
  const base = solarCycle(t)
  const values: Record<string, number> = {}
  if (t <= 2026.8) {
    values.observed = Math.max(0, Math.round(base * (0.72 + 0.5 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43))) + Math.sin(i * 2.3) * 6))
    values.smoothed = Math.round(base)
  }
  if (t >= 2026.7) {
    const spread = 6 + (t - 2026.7) * 7
    values.predicted = Math.round(base)
    values.predictedLow = Math.max(0, Math.round(base - spread))
    values.predictedHigh = Math.round(base + spread)
  }
  return { label: `${SUN_MONTHS[i % 12]} ${year}`, values }
})
export const sunspotRange: [number, number] = [12 * 12, sunspots.length - 1]
export const wholeNumber: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
// A small workflow for the flow canvas.
export const flowNodes = [
  { id: 'trigger', type: 'input' as const, position: { x: 0, y: 120 }, label: 'New signup', description: 'Webhook', icon: '⚡', sourcePosition: 'right' as const },
  { id: 'enrich', position: { x: 260, y: 40 }, label: 'Enrich profile', description: 'Clearbit lookup', icon: '◎', sourcePosition: 'right' as const, targetPosition: 'left' as const },
  { id: 'score', position: { x: 260, y: 200 }, label: 'Score lead', description: 'AI model', icon: '✦', color: 'var(--us-chart-3)', sourcePosition: 'right' as const, targetPosition: 'left' as const },
  { id: 'route', position: { x: 520, y: 120 }, label: 'Route', description: 'Score above 70?', icon: '⑂', color: 'var(--us-chart-2)', sourcePosition: 'right' as const, targetPosition: 'left' as const },
  { id: 'sales', type: 'output' as const, position: { x: 780, y: 40 }, label: 'Notify sales', description: 'Slack #leads', icon: '✉', color: 'var(--us-chart-5)', targetPosition: 'left' as const },
  { id: 'nurture', type: 'output' as const, position: { x: 780, y: 220 }, label: 'Nurture email', description: '5-day sequence', icon: '↻', color: 'var(--us-chart-4)', targetPosition: 'left' as const },
]
export const flowEdges = [
  { id: 'e1', source: 'trigger', target: 'enrich', animated: true },
  { id: 'e2', source: 'trigger', target: 'score', animated: true },
  { id: 'e3', source: 'enrich', target: 'route', type: 'smoothstep' as const },
  { id: 'e4', source: 'score', target: 'route', type: 'smoothstep' as const },
  { id: 'e5', source: 'route', target: 'sales', label: 'Hot', markerEnd: 'arrowclosed' as const, color: 'var(--us-chart-5)' },
  { id: 'e6', source: 'route', target: 'nurture', label: 'Warm', markerEnd: 'arrowclosed' as const },
]
export const cropAspects = [{ label: '1:1', value: 1 }, { label: '4:3', value: 4 / 3 }, { label: '16:9', value: 16 / 9 }, { label: '3:4', value: 3 / 4 }]
export const gridTiles = [
  { id: 'revenue', x: 0, y: 0, w: 2, h: 2, title: 'Revenue', value: '$48.2k', description: '↑ 12% on last month', color: 'var(--us-chart-1)' },
  { id: 'users', x: 2, y: 0, w: 2, h: 2, title: 'Active users', value: '8,431', description: '312 online now', color: 'var(--us-chart-2)' },
  { id: 'churn', x: 4, y: 0, w: 2, h: 2, title: 'Churn', value: '2.1%', description: 'Down from 2.6%', color: 'var(--us-chart-3)' },
  { id: 'notes', x: 0, y: 2, w: 3, h: 2, title: 'Notes', description: 'Drag a tile by its header, resize it from the corner. The others make room.', color: 'var(--us-chart-4)' },
  { id: 'goals', x: 3, y: 2, w: 3, h: 1, title: 'Q4 goal', value: '72%', color: 'var(--us-chart-5)' },
  { id: 'nps', x: 3, y: 3, w: 1, h: 1, title: 'NPS', value: '64', color: 'var(--us-chart-6)' },
  { id: 'pinned', x: 4, y: 3, w: 2, h: 1, title: 'Pinned', description: 'Static: stays put', static: true },
]
export const boardItems = [
  { id: 'photo', kind: 'image' as const, x: 40, y: 48, w: 220, h: 150, rotate: -4, src: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=440&q=75' },
  { id: 'title', kind: 'text' as const, x: 300, y: 60, w: 250, h: 56, label: 'Kyoto in spring' },
  { id: 'tag', kind: 'rect' as const, x: 300, y: 132, w: 140, h: 44, label: 'Book now', color: 'var(--us-chart-1)' },
  { id: 'dot', kind: 'ellipse' as const, x: 470, y: 150, w: 90, h: 90, color: 'var(--us-chart-3)', rotate: 0 },
  { id: 'note', kind: 'rect' as const, x: 120, y: 240, w: 180, h: 70, label: '7 nights · from $1,240', color: 'var(--us-chart-2)', rotate: 3 },
]
// A doodle for the sketch canvas: a sun, hills, a path and a highlighted note.
const arcPts = (cx: number, cy: number, r: number, a0: number, a1: number, n = 28): [number, number][] => Array.from({ length: n + 1 }, (_, i) => {
  const a = a0 + ((a1 - a0) * i) / n
  return [Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r)]
})
export const sketchDoodle = [
  { id: 'sun', tool: 'pen' as const, color: 'var(--us-chart-2)', size: 4, points: arcPts(420, 130, 40, 0, Math.PI * 2, 36) },
  ...Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2
    return { id: `ray${i}`, tool: 'pen' as const, color: 'var(--us-chart-2)', size: 4, points: [[Math.round(420 + Math.cos(a) * 54), Math.round(130 + Math.sin(a) * 54)], [Math.round(420 + Math.cos(a) * 72), Math.round(130 + Math.sin(a) * 72)]] as [number, number][] }
  }),
  { id: 'hill1', tool: 'pen' as const, color: 'var(--us-chart-5)', size: 4, points: arcPts(200, 430, 170, Math.PI, Math.PI * 2, 30) },
  { id: 'hill2', tool: 'pen' as const, color: 'var(--us-chart-4)', size: 4, points: arcPts(400, 440, 140, Math.PI, Math.PI * 2, 30) },
  { id: 'path', tool: 'pen' as const, color: 'var(--ui-foreground)', size: 2, points: Array.from({ length: 24 }, (_, i) => [Math.round(150 + i * 9 + Math.sin(i / 2.5) * 22), Math.round(400 - i * 7)] as [number, number]) },
  { id: 'note', tool: 'highlighter' as const, color: 'var(--us-chart-3)', size: 8, points: [[70, 92], [130, 90], [200, 93], [262, 91]] as [number, number][] },
  { id: 'text', tool: 'pen' as const, color: 'var(--ui-foreground)', size: 2, points: Array.from({ length: 40 }, (_, i) => [74 + i * 4.7, Math.round(92 + Math.sin(i * 1.3) * 9 - (i % 5 === 0 ? 6 : 0))] as [number, number]) },
]
export * from './maps-data'

// Heroes you can try: a request, a week and a booking.
import type { RequestSample, RequestCase } from '@uispace/core/blocks/hero-request'
import type { CalendarEvent, CalendarInvite } from '@uispace/core/blocks/hero-calendar'
import type { BookingChoice, BookingDay } from '@uispace/core/blocks/hero-booking'
export const requestSamples: RequestSample[] = [
  { id: 'node', label: 'Node', code: "await relay.messages.send({\n  to: '{{to}}',\n  via: ['whatsapp', 'sms', 'email'],\n  text: 'Your order is ready.',\n})" },
  { id: 'python', label: 'Python', code: "relay.messages.send(\n    to='{{to}}',\n    via=['whatsapp', 'sms', 'email'],\n    text='Your order is ready.',\n)" },
  { id: 'curl', label: 'cURL', code: "curl https://api.relay.dev/messages \\\n  -H 'Authorization: Bearer $KEY' \\\n  -d to='{{to}}' \\\n  -d via='whatsapp,sms,email' \\\n  -d text='Your order is ready.'" },
]
export const requestCases: RequestCase[] = [
  { id: 'sms', label: 'No WhatsApp', to: '+351 912 555 014', app: 'Messages', result: 'Delivered by SMS in 1.2 s', steps: [{ id: 'a', label: 'Accepted', text: 'Queued once, safe to retry', state: 'ok', time: '38 ms' }, { id: 'b', label: 'WhatsApp', text: 'No account on this number', state: 'skip', time: '210 ms' }, { id: 'c', label: 'SMS', text: 'Delivered in Portugal', state: 'ok', time: '1.2 s' }] },
  { id: 'whatsapp', label: 'On WhatsApp', to: '+55 11 95555 0147', app: 'WhatsApp', result: 'Delivered on WhatsApp in 0.6 s', steps: [{ id: 'a', label: 'Accepted', text: 'Queued once, safe to retry', state: 'ok', time: '41 ms' }, { id: 'b', label: 'WhatsApp', text: 'Delivered in Brazil', state: 'ok', time: '0.6 s' }, { id: 'c', label: 'SMS', text: 'Not needed, not charged', state: 'skip' }] },
  { id: 'email', label: 'Phone is off', to: '+49 151 5555 0162', app: 'Mail', result: 'Delivered by email in 31 s', steps: [{ id: 'a', label: 'Accepted', text: 'Queued once, safe to retry', state: 'ok', time: '36 ms' }, { id: 'b', label: 'WhatsApp, SMS', text: 'No answer in 30 s', state: 'skip', time: '30 s' }, { id: 'c', label: 'Email', text: 'Delivered to the inbox', state: 'ok', time: '31 s' }] },
]
export const weekEvents: CalendarEvent[] = [
  { id: 'write', title: 'Write', day: 0, start: 9, length: 3, kind: 'focus' },
  { id: 'design', title: 'Design', day: 1, start: 13, length: 3, kind: 'focus' },
  { id: 'think', title: 'Think', day: 2, start: 9, length: 2.5, kind: 'focus' },
  { id: 'build', title: 'Build', day: 3, start: 13, length: 4, kind: 'focus' },
  { id: 'plan', title: 'Plan the month', day: 4, start: 9, length: 2, kind: 'focus' },
  { id: 'standup', title: 'Standup', day: 1, start: 9.5, length: 0.5, kind: 'meeting', who: 'Team' },
  { id: 'lunch', title: 'Lunch with Rui', day: 0, start: 12.5, length: 1, kind: 'meeting', who: 'Rui' },
  { id: 'crit', title: 'Design crit', day: 2, start: 14, length: 1, kind: 'meeting', who: 'Ama, Jo' },
  { id: 'hana', title: 'Investor call', day: 3, start: 10, length: 1, kind: 'meeting', who: 'Hana' },
  { id: 'demo', title: 'Demo', day: 4, start: 15, length: 1, kind: 'meeting', who: 'Everyone' },
]
export const weekInvites: CalendarInvite[] = [
  { id: 'sync', title: 'Quick sync', length: 1, who: 'Ama' },
  { id: 'pricing', title: 'Pricing review', length: 1, who: 'Jo' },
  { id: 'brain', title: 'Pick your brain', length: 1, who: 'Marcus' },
  { id: 'hiring', title: 'Hiring chat', length: 1, who: 'Rui' },
]
export const surfPhoto = photo('1613450861177-c281f178b920', 2000, 1200)
export const surfChoices: BookingChoice[] = [
  { id: 'first', label: 'First time', text: '2 hours, 6 people', price: 45 },
  { id: 'improver', label: 'Improver', text: '2 hours, with video', price: 60 },
  { id: 'family', label: 'Family', text: 'You and a child of 7 or more', price: 80 },
]
export const surfDays: BookingDay[] = [
  { id: 'sat', label: 'Sat 16', detail: '0.8 m, clean', left: 3 },
  { id: 'sun', label: 'Sun 17', detail: '0.7 m, clean', left: 1 },
  { id: 'wed', label: 'Wed 20', detail: '1.0 m, light wind', left: 6 },
  { id: 'sat2', label: 'Sat 23', detail: '0.6 m, clean', left: 0 },
]

// More heroes you can try: notes, projects, a cited answer, a game, an issue and an account page.
import type { FieldNote, Finding } from '@uispace/core/blocks/hero-notes'
import type { ProjectItem } from '@uispace/core/blocks/hero-projects'
import type { AnswerQuestion } from '@uispace/core/blocks/hero-answer'
import type { IssuePage } from '@uispace/core/blocks/hero-issue'
export const fieldFindings: Finding[] = [{ id: 'trust', title: 'They keep a paper copy' }, { id: 'time', title: 'It happens at the sink' }, { id: 'help', title: 'A sister does the setup' }]
export const fieldNotes: FieldNote[] = [
  { id: 'n1', text: 'Writes every dose on the calendar too', group: 'trust', who: 'Ines, 71' },
  { id: 'n2', text: 'Opens the app with wet hands', group: 'time', who: 'Marek, 38' },
  { id: 'n3', text: '“My sister put it on my phone”', group: 'help', who: 'Joan, 66' },
  { id: 'n4', text: 'Prints the screen every Sunday', group: 'trust', who: 'Ravi, 59' },
  { id: 'n5', text: 'Password is on the fridge', group: 'help', who: 'Ines, 71' },
  { id: 'n6', text: 'Pills live next to the kettle', group: 'time', who: 'Dot, 80' },
  { id: 'n7', text: 'Reads it aloud while cooking', group: 'time', who: 'Lucía, 44' },
  { id: 'n8', text: '“If it breaks I ring Beth”', group: 'help', who: 'Dot, 80' },
  { id: 'n9', text: 'Shows the doctor paper, not the app', group: 'trust', who: 'Marek, 38' },
]
export const timberProjects: ProjectItem[] = [
  { id: 'larkhall', name: 'Larkhall Yard', text: '140 homes, Bristol', year: '2026', image: photo('1759899564526-ed590258cb4d', 1400, 1500), alt: 'Timber balconies stepping up to a corner against a blue sky' },
  { id: 'pinewood', name: 'Pine House', text: 'A house for four, Surrey', year: '2025', image: photo('1609319172668-8b4f021f3b7b', 1400, 1500), alt: 'A tall timber house standing among pine trunks' },
  { id: 'aula', name: 'The Aula', text: 'A school hall, Aarhus', year: '2024', image: photo('1584247793672-567c535a5e44', 1400, 1500), alt: 'A spiral stair lined in curved timber' },
  { id: 'lookout', name: 'Harbour Lookout', text: 'A public shelter, Bergen', year: '2023', image: photo('1630825568715-1a4f9405aeeb', 1400, 1500), alt: 'A folded timber room with triangular openings to the sky' },
]
export const answerQuestions: AnswerQuestion[] = [
  { id: 'cobalt', label: 'Cobalt-free batteries', question: 'Which batteries could replace cobalt by 2030?', work: '412 sources read in 9 minutes', sentences: [
    { id: 'a', text: 'Iron phosphate cells already do, in most cars built for the city.', source: 's1' },
    { id: 'b', text: 'Sodium-ion is next for storage, at about two thirds of the cost.', source: 's2' },
    { id: 'c', text: 'For long range, manganese-rich cells look closest, but they still fade too fast.', source: 's3' },
  ], sources: [
    { id: 's1', title: 'Cell chemistry in new cars', from: 'Example Energy Review, 2025', quote: 'more than half of small cars now ship without cobalt' },
    { id: 's2', title: 'Sodium-ion at grid scale', from: 'Example Storage Report, 2026', quote: 'installed cost fell to 64% of the lithium baseline' },
    { id: 's3', title: 'Capacity fade in manganese-rich cathodes', from: 'Example Materials Journal, 2025', quote: 'a fifth of capacity was lost within 600 cycles' },
  ] },
  { id: 'trees', label: 'Street trees', question: 'How much do street trees cool a city?', work: '268 sources read in 6 minutes', sentences: [
    { id: 'a', text: 'A shaded street is two to four degrees cooler on a hot afternoon.', source: 's1' },
    { id: 'b', text: 'Most of that comes from shade, not from the water leaves give off.', source: 's2' },
    { id: 'c', text: 'It takes about fifteen years, so what you plant now is for 2041.', source: 's3' },
  ], sources: [
    { id: 's1', title: 'Air temperature under tree cover', from: 'Example Urban Climate, 2024', quote: 'a median difference of 2.9 °C at 3 pm' },
    { id: 's2', title: 'Shade or transpiration?', from: 'Example Forestry Letters, 2023', quote: 'shade explained 71% of the effect' },
    { id: 's3', title: 'How fast canopies close', from: 'Example City Survey, 2025', quote: 'cover became useful between years 12 and 17' },
  ] },
  { id: 'sleep', label: 'Naps', question: 'Does a short nap make up for a bad night?', work: '351 sources read in 8 minutes', sentences: [
    { id: 'a', text: 'Partly: twenty minutes brings alertness back for two or three hours.', source: 's1' },
    { id: 'b', text: 'It does not bring back memory for what you learned the day before.', source: 's2' },
    { id: 'c', text: 'After 3 pm it tends to cost you the next night too.', source: 's3' },
  ], sources: [
    { id: 's1', title: 'Short naps and reaction time', from: 'Example Sleep Studies, 2024', quote: 'the benefit held for 155 minutes on average' },
    { id: 's2', title: 'Memory after restricted sleep', from: 'Example Cognition, 2022', quote: 'recall stayed 18% lower, nap or no nap' },
    { id: 's3', title: 'Late naps and sleep onset', from: 'Example Sleep Studies, 2025', quote: 'each took 24 minutes longer to fall asleep' },
  ] },
]
export const gameRounds = [[6, 3, 4, 8], [2, 5, 7, 5], [1, 9, 6, 2], [3, 4, 3, 8]]
export const gameCheers = ['{sum} makes {goal}. Nice!', '{sum}: a perfect {goal}!', 'You found it: {sum}.', 'Three numbers can make {goal} too!']
export const issuePages: IssuePage[] = [
  { id: 'cover', kind: 'cover', image: photo('1558247975-9322a2a81bf1', 900, 1200), alt: 'A woman walking past a bus at night', kicker: 'Issue 24', title: 'Night shifts' },
  { id: 'contents', kind: 'text', kicker: 'Inside', title: 'Twelve stories, all after midnight', text: 'The last bus and who takes it. A bakery that opens when the bars close. What a crossing sounds like at three in the morning.' },
  { id: 'bread', kind: 'photo', image: photo('1509440159596-0249088772ff', 900, 1200), alt: 'Dark loaves dusted with flour' },
  { id: 'bakers', kind: 'text', kicker: 'Naples', title: 'The night bakers', text: 'By two the ovens are the only light on the street. Ciro has worked here for thirty-one years and has never once eaten bread that was more than an hour old.' },
  { id: 'crossing', kind: 'photo', image: photo('1555397430-57791c75748a', 900, 1200), alt: 'A city crossing lit by signs at night' },
  { id: 'back', kind: 'cover', image: photo('1608690158878-1a96b29b455b', 900, 1200), alt: 'A wet avenue lit pink and violet', kicker: 'Next issue', title: 'The first train' },
]
export const authFace = face(FACES[10])
export const splitPhoto = photo('1524758631624-e2822e304c36', 1100, 1000)
export * from './items-next'
export * from './items-work'
export * from './items-craft'
export * from './items-media'
export * from './items-sidebar'
