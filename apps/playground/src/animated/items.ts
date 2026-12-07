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
