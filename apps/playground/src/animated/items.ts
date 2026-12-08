import type { SwipeDeckItem } from '@uiverse/core/swipe-deck'

export const trips: SwipeDeckItem[] = [
  { id: 'kyoto', title: 'Kyoto', subtitle: 'Temples and tea houses', color: 'oklch(0.62 0.17 25)' },
  { id: 'lisbon', title: 'Lisbon', subtitle: 'Tiles, trams, pastéis', color: 'oklch(0.6 0.14 230)' },
  { id: 'marrakesh', title: 'Marrakesh', subtitle: 'Souks and riads', color: 'oklch(0.66 0.15 60)' },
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
  { id: 'files', label: 'Files', icon: '🗂', color: 'oklch(0.62 0.15 250)' },
  { id: 'compass', label: 'Compass', icon: '🧭', color: 'oklch(0.66 0.12 200)' },
  { id: 'mail', label: 'Mail', icon: '✉', color: 'oklch(0.6 0.16 265)' },
  { id: 'music', label: 'Music', icon: '♫', color: 'oklch(0.62 0.2 15)' },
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
  { id: 'fern', title: 'Fern', color: 'oklch(0.62 0.13 150)' },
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
  { id: 'ada', name: 'Ada Lovelace', color: 'oklch(0.62 0.16 25)' },
  { id: 'alan', name: 'Alan Turing', color: 'oklch(0.6 0.13 220)' },
  { id: 'grace', name: 'Grace Hopper', color: 'oklch(0.64 0.14 150)' },
  { id: 'linus', name: 'Linus Torvalds', color: 'oklch(0.66 0.15 70)' },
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
  { id: 'deck', title: 'Swipe deck', meta: 'Gestures · 2026', color: 'oklch(0.65 0.16 25)' },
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
  { id: 'p1', name: 'Zernonia', role: 'Creator', initials: 'ZN', color: 'oklch(0.62 0.17 290)' },
  { id: 'p2', name: 'Ava Lim', role: 'Design', initials: 'AL', color: 'oklch(0.66 0.16 25)' },
  { id: 'p3', name: 'Kai Chen', role: 'Engineering', initials: 'KC', color: 'oklch(0.64 0.13 200)' },
  { id: 'p4', name: 'Mia Tan', role: 'Product', initials: 'MT', color: 'oklch(0.7 0.14 140)' },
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
