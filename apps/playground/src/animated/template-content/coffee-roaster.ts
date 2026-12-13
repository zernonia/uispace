// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Ember & Bean: a small coffee roaster. Replace the coffees, the prices and the dates.
import type { ShopItem } from '@uispace/core/blocks/product-grid'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'shop', label: 'Shop' }, { id: 'subscribe', label: 'Subscribe' }, { id: 'cafe', label: 'The café' }]

export const story = [
  { id: 's1', eyebrow: 'Sourcing', title: 'We know every farmer by name', text: 'Seven farms, visited every harvest, paid well above Fairtrade, and named on every bag.', points: ['Direct trade', 'Paid on delivery'], bars: [40, 48, 55, 61, 70, 76, 84] },
  { id: 's2', eyebrow: 'Roasting', title: 'Roasted on Tuesday, at your door Thursday', text: 'Small batches on a 1962 Probat, light enough to taste where it came from.', points: ['12 kg batches', 'Roast date on the bag'], bars: [20, 35, 60, 85, 70, 50, 30] },
]

export const coffees: ShopItem[] = [
  { id: 'c1', name: 'Huila, Colombia', price: 14, category: 'Filter', hue: 30, badge: 'New crop', rating: 4.9, image: photo('1642437271884-fe1d3393eef9', 640, 800) },
  { id: 'c2', name: 'Yirgacheffe, Ethiopia', price: 16, category: 'Filter', hue: 50, rating: 4.8, image: photo('1512372388054-a322888e67a6', 640, 800) },
  { id: 'c3', name: 'House espresso', price: 13, category: 'Espresso', hue: 15, rating: 4.7, image: photo('1562051036-e0eea191d42f', 640, 800) },
  { id: 'c4', name: 'Decaf, Peru', price: 14, category: 'Espresso', hue: 70, rating: 4.6, image: photo('1559056199-641a0ac8b55e', 640, 800) },
  { id: 'c5', name: 'Hario V60 kit', price: 38, category: 'Gear', hue: 200, image: photo('1541469406036-71229832e06e', 640, 800) },
  { id: 'c6', name: 'Gift subscription', price: 42, category: 'Gear', hue: 340, badge: '3 months', image: photo('1685798830559-c116586a0d33', 640, 800) },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Fiona L.', rating: 5, title: 'Tastes of blueberries, honestly', text: 'The Yirgacheffe made me understand tasting notes.', date: 'Dec 2', helpful: 22, verified: true },
  { id: 'r2', author: 'Ollie D.', rating: 5, title: 'Best espresso blend I have bought', text: 'Forgiving on my home machine and great with milk.', date: 'Nov 18', helpful: 14, verified: true },
  { id: 'r3', author: 'Rana H.', rating: 4, title: 'Lovely, ships fast', text: 'Roasted Tuesday, arrived Thursday, as promised.', date: 'Nov 3', helpful: 6 },
]

export const cuppings: EventItem[] = [
  { id: 'e1', title: 'Saturday cupping', date: '2027-01-09', time: '10:00', place: 'The roastery, Bristol', seats: 4, hue: 30 },
  { id: 'e2', title: 'Home espresso class', date: '2027-01-23', time: '14:00', place: 'The roastery, Bristol', seats: 2, hue: 15 },
  { id: 'e3', title: 'Live: brewing with the farmer', date: '2027-02-06', time: '17:00 GMT', place: '', online: true, hue: 50 },
]

export const footer: FooterColumn[] = [
  { id: 'shop', title: 'Shop', links: ['Filter', 'Espresso', 'Subscriptions', 'Gifts'] },
  { id: 'learn', title: 'Learn', links: ['Brew guides', 'Our farms', 'Cuppings', 'Wholesale'] },
  { id: 'visit', title: 'Visit', links: ['The café', 'Opening hours', 'Contact', 'Careers'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.119 45), oklch(0.8 0.119 45))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 45), oklch(0.2 0.05 45))",
  "--ui-ring": "light-dark(oklch(0.52 0.119 45 / 0.24), oklch(0.8 0.119 45 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.119 45 / 0.7), oklch(0.8 0.119 45 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.119 45), oklch(0.8 0.119 45)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 45), oklch(0.2 0.05 45)); --ui-ring: light-dark(oklch(0.52 0.119 45 / 0.24), oklch(0.8 0.119 45 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.119 45 / 0.7), oklch(0.8 0.119 45 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
