// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Beacon House: a hotel in a lighthouse keeper's cottages. Replace the rooms, the stays and the reviews.
import type { EventItem } from '@uiverse/core/blocks/events-list'
import type { Review } from '@uiverse/core/blocks/reviews-summary'
import type { ContactWay } from '@uiverse/core/blocks/contact-split'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'

export const nav = [{ id: 'rooms', label: 'Rooms' }, { id: 'stays', label: 'Stays' }, { id: 'kitchen', label: 'Kitchen' }]

export const rooms = [
  { id: 'r1', eyebrow: 'The cottages', title: 'Six rooms where the keepers lived', text: 'Thick stone walls, deep baths and windows facing the sea, a hundred metres from the light.', points: ['Sea view from every bed', 'Woodburners'], bars: [60, 66, 72, 70, 78, 86, 92] },
  { id: 'r2', eyebrow: 'The kitchen', title: 'Dinner from the boats below', text: 'Whatever the two boats in the cove bring in, cooked over fire and served at one long table.', points: ['Set menu at 7', 'Breakfast till 11'], bars: [40, 55, 63, 70, 74, 80, 88] },
]

export const stays: EventItem[] = [
  { id: 's1', title: 'Storm-watching weekend', date: '2027-01-22', time: 'Fri–Sun', place: 'Beacon House, Cornwall', seats: 2, hue: 210 },
  { id: 's2', title: 'Keeper’s night in the lamp room', date: '2027-02-13', time: '21:00', place: 'The lighthouse', seats: 1, hue: 45 },
  { id: 's3', title: 'Foraging and fire cooking', date: '2027-03-05', time: '10:00', place: 'The cove', seats: 6, hue: 140 },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Helen & Rob', rating: 5, title: 'Fell asleep to the foghorn', text: 'The quietest, most beautiful place we have stayed. Dinner was unreal.', date: 'Dec 1', helpful: 33, verified: true },
  { id: 'r2', author: 'Nadia F.', rating: 5, title: 'Storm weekend was magic', text: 'Waves over the rocks, a bath and a book. Exactly what I needed.', date: 'Nov 17', helpful: 21, verified: true },
  { id: 'r3', author: 'Chris O.', rating: 4, title: 'Remote, in the best way', text: 'Bring walking boots. The road in is an adventure.', date: 'Oct 29', helpful: 8 },
]

export const ways: ContactWay[] = [
  { id: 'stay', label: 'Stays', value: 'stay@beaconhouse.co.uk' },
  { id: 'phone', label: 'Phone', value: '+44 1736 960 412' },
  { id: 'where', label: 'Find us', value: 'Penwith Point, Cornwall TR19' },
]

export const footer: FooterColumn[] = [
  { id: 'stay', title: 'Stay', links: ['Rooms', 'Stays', 'Gift vouchers', 'Exclusive hire'] },
  { id: 'eat', title: 'Eat', links: ['Kitchen', 'Long table', 'Picnics', 'Dietary needs'] },
  { id: 'us', title: 'Beacon House', links: ['Getting here', 'Story of the light', 'Contact', 'Jobs'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.102 215), oklch(0.8 0.102 215))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 215), oklch(0.2 0.05 215))",
  "--ui-ring": "light-dark(oklch(0.52 0.102 215 / 0.24), oklch(0.8 0.102 215 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.102 215 / 0.7), oklch(0.8 0.102 215 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "6px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.102 215), oklch(0.8 0.102 215)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 215), oklch(0.2 0.05 215)); --ui-ring: light-dark(oklch(0.52 0.102 215 / 0.24), oklch(0.8 0.102 215 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.102 215 / 0.7), oklch(0.8 0.102 215 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 6px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
