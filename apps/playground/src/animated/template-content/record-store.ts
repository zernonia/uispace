// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Groove: an independent record shop. Replace the records, the sessions and the gigs.
import type { ShopItem } from '@uiverse/core/blocks/product-grid'
import type { Episode } from '@uiverse/core/blocks/podcast-episodes'
import type { EventItem } from '@uiverse/core/blocks/events-list'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'records', label: 'Records' }, { id: 'sessions', label: 'Sessions' }, { id: 'gigs', label: 'In-store' }]

export const words = ['jazz', 'soul', 'dub', 'ambient', 'Afrobeat']

export const records: ShopItem[] = [
  { id: 'r1', name: 'Night Swimming, LP', price: 28, category: 'Jazz', hue: 220, badge: 'Staff pick', rating: 4.9, image: photo('1603048588665-791ca8aea617', 640, 800) },
  { id: 'r2', name: 'Heatwave Soul Vol. 2', price: 24, category: 'Soul', hue: 25, rating: 4.8, image: photo('1616714109948-c74fe5029a4d', 640, 800) },
  { id: 'r3', name: 'Low Tide Dub', price: 22, category: 'Dub', hue: 150, rating: 4.7, image: photo('1580656449278-e8381933522c', 640, 800) },
  { id: 'r4', name: 'Slow Weather', price: 30, category: 'Ambient', hue: 200, badge: 'Limited', rating: 4.9, image: photo('1602848596718-45693ff58c78', 640, 800) },
  { id: 'r5', name: 'Lagos Nights 1975', price: 32, category: 'Afrobeat', hue: 45, rating: 4.8, image: photo('1526394931762-90052e97b376', 640, 800) },
  { id: 'r6', name: 'Gift card', price: 25, category: 'Gifts', hue: 330, image: photo('1602848597941-0d3d3a2c1241', 640, 800) },
]

export const sessions: Episode[] = [
  { id: 's1', number: 112, title: 'Spiritual jazz for a wet Sunday', text: 'Two hours from the back room, all vinyl, all from this week’s deliveries.', minutes: 118, date: 'Sunday', hue: 220, image: photo('1459749411175-04bf5292ceea', 480, 480) },
  { id: 's2', number: 111, title: 'Dub plates with Ras Kofi', text: 'Pressings you cannot buy, played on the shop’s own system.', minutes: 96, date: 'Last week', hue: 150, image: photo('1470229722913-7c0e2dbbafd3', 480, 480) },
  { id: 's3', number: 110, title: 'Ambient for a long train', text: 'Soft synths and field recordings from the new-arrivals rack.', minutes: 74, date: 'Nov 29', hue: 200, image: photo('1514525253161-7a46d19cd819', 480, 480) },
]

export const gigs: EventItem[] = [
  { id: 'g1', title: 'Moana Quartet, live in the shop', date: '2027-01-15', time: '19:00', place: 'Groove, Leeds', seats: 18, hue: 220 },
  { id: 'g2', title: 'Record fair, 40 dealers', date: '2027-01-30', time: '10:00', place: 'Corn Exchange, Leeds', seats: 300, hue: 25 },
  { id: 'g3', title: 'Listening club: Kind of Blue', date: '2027-02-04', time: '20:00', place: 'Groove, Leeds', seats: 6, hue: 260 },
]

export const voices = [
  { id: 't1', quote: 'The staff picks have never once let me down.', name: 'Callum R.', role: 'Customer since 2009' },
  { id: 't2', quote: 'Best in-store gigs in the north. Bring earplugs.', name: 'Leeds Music Weekly', role: 'Review' },
  { id: 't3', quote: 'They found a pressing I had looked for for twelve years.', name: 'Ama O.', role: 'Collector' },
  { id: 't4', quote: 'The Sunday sessions are my favourite radio.', name: 'Pete F.', role: 'Listener' },
]

export const footer: FooterColumn[] = [
  { id: 'shop', title: 'Shop', links: ['New in', 'Staff picks', 'Pre-orders', 'Gift cards'] },
  { id: 'listen', title: 'Listen', links: ['Sessions', 'In-store gigs', 'Listening club', 'Playlists'] },
  { id: 'visit', title: 'Visit', links: ['Opening hours', 'Sell us records', 'Contact', 'Jobs'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 30), oklch(0.8 0.153 30))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 30), oklch(0.2 0.05 30))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 30 / 0.24), oklch(0.8 0.153 30 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 30 / 0.7), oklch(0.8 0.153 30 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "6px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 30), oklch(0.8 0.153 30)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 30), oklch(0.2 0.05 30)); --ui-ring: light-dark(oklch(0.52 0.153 30 / 0.24), oklch(0.8 0.153 30 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 30 / 0.7), oklch(0.8 0.153 30 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 6px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
