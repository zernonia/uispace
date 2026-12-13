// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Lava Lounge: a 1970s cocktail bar. Replace the drinks, the nights and the reviews.
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { ContactWay } from '@uispace/core/blocks/contact-split'

export const nav = [{ id: 'drinks', label: 'Drinks' }, { id: 'nights', label: 'Nights' }, { id: 'book', label: 'Book' }]

export const menu = [
  { id: 'm1', eyebrow: 'The drinks', title: 'Seventies classics, done properly', text: 'Grasshoppers, harvey wallbangers and a piña colada that would make you blush, all with fresh juice.', points: ['Fourteen house cocktails', 'Zero-proof list'], bars: [50, 62, 58, 74, 80, 72, 90] },
  { id: 'm2', eyebrow: 'The room', title: 'Shag carpet, low lamps, records only', text: 'Forty seats, sixty lava lamps and a DJ who plays only from the shelf behind the bar.', points: ['Booths for six', 'Walk-ins after 10'], bars: [90, 80, 70, 76, 84, 92, 98] },
]

export const nights: EventItem[] = [
  { id: 'n1', title: 'Disco Thursdays', date: '2027-01-14', time: '20:00', place: 'Lava Lounge', seats: 12, hue: 330 },
  { id: 'n2', title: 'Fondue & funk', date: '2027-01-17', time: '18:30', place: 'Lava Lounge', seats: 6, hue: 40 },
  { id: 'n3', title: 'Cocktail class: tiki', date: '2027-01-24', time: '15:00', place: 'The back bar', seats: 4, hue: 160 },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Jasmine T.', rating: 5, title: 'Like walking into 1976', text: 'The grasshopper is unreasonably good and the playlist is perfect.', date: 'Dec 5', helpful: 28, verified: true },
  { id: 'r2', author: 'Owen P.', rating: 5, title: 'Best birthday booth', text: 'Fondue, a lava lamp of our own and a bartender who knew every song.', date: 'Nov 30', helpful: 15, verified: true },
  { id: 'r3', author: 'Bea L.', rating: 4, title: 'Busy, worth it', text: 'Book ahead on Fridays. The zero-proof list is a treat.', date: 'Nov 20', helpful: 9 },
]

export const ways: ContactWay[] = [
  { id: 'book', label: 'Bookings', value: 'hello@lavalounge.bar' },
  { id: 'phone', label: 'Phone', value: '+44 113 496 0712' },
  { id: 'where', label: 'Find us', value: '9 Mill Hill, Leeds · Wed–Sun from 5pm' },
]

export const footer = [
  { id: 'bar', title: 'The bar', links: ['Drinks', 'Food', 'Nights', 'Private hire'] },
  { id: 'visit', title: 'Visit', links: ['Book a booth', 'Opening hours', 'Accessibility', 'Gift vouchers'] },
  { id: 'us', title: 'Lava Lounge', links: ['About', 'Jobs', 'Press', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 335), oklch(0.8 0.187 335))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 335), oklch(0.2 0.05 335))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 335 / 0.24), oklch(0.8 0.187 335 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 335 / 0.7), oklch(0.8 0.187 335 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "18px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 335), oklch(0.8 0.187 335)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 335), oklch(0.2 0.05 335)); --ui-ring: light-dark(oklch(0.52 0.187 335 / 0.24), oklch(0.8 0.187 335 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 335 / 0.7), oklch(0.8 0.187 335 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 18px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
