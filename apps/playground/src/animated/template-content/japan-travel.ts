// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Kumo: small-group journeys through Japan. Replace the brand, the copy and the dates.
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { ContactWay } from '@uispace/core/blocks/contact-split'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const nav = [{ id: 'journeys', label: 'Journeys' }, { id: 'stays', label: 'Where we stay' }, { id: 'journal', label: 'Journal' }]

export const days = [
  { id: 'd1', eyebrow: 'Kyoto', title: 'Temples before the crowds', text: 'We open the gates at Fushimi Inari at dawn, with a monk who has walked them every morning for thirty years.', points: ['Dawn walks', 'Tea with a tea master'], bars: [30, 45, 60, 72, 80, 88, 95] },
  { id: 'd2', eyebrow: 'Kiso valley', title: 'The old post road, on foot', text: 'Eight kilometres of cedar forest between Magome and Tsumago, with your bags sent ahead.', points: ['Luggage forwarded', 'Ryokan with hot springs'], bars: [20, 40, 50, 70, 65, 80, 90] },
  { id: 'd3', eyebrow: 'Naoshima', title: 'Art on an island', text: 'Museums built into hillsides and a pumpkin on a pier. We stay the night when the day-trippers leave.', points: ['After-hours museum visit', 'Island bikes'], bars: [50, 55, 70, 60, 85, 90, 100] },
]

export const departures: EventItem[] = [
  { id: 'k1', title: 'Spring blossom · 12 days', date: '2027-03-28', time: 'Tokyo → Kyoto', place: 'Group of 10', seats: 3, hue: 340 },
  { id: 'k2', title: 'Kiso valley walk · 9 days', date: '2027-05-10', time: 'Nagoya → Tokyo', place: 'Group of 8', seats: 6, hue: 150 },
  { id: 'k3', title: 'Autumn temples · 12 days', date: '2027-11-14', time: 'Tokyo → Kyoto', place: 'Group of 10', seats: 1, hue: 25 },
  { id: 'k4', title: 'Live Q&A with our guides', date: '2027-01-20', time: '19:00 GMT', place: '', online: true, hue: 220 },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Helen W.', rating: 5, title: 'The dawn at Fushimi Inari', text: 'We had the gates to ourselves. I have been to Japan four times and never seen it like that.', date: 'Nov', helpful: 31, verified: true },
  { id: 'r2', author: 'Marcus O.', rating: 5, title: 'Small group, big days', text: 'Ten of us, two guides who knew everyone. Felt like travelling with friends who live there.', date: 'Oct', helpful: 18, verified: true },
  { id: 'r3', author: 'Sana K.', rating: 4, title: 'Wonderful, if busy', text: 'Some days were long. Every one was worth it.', date: 'Oct', helpful: 7 },
]

export const ways: ContactWay[] = [
  { id: 'email', label: 'Email', value: 'hello@kumo.travel' },
  { id: 'office', label: 'Office', value: 'Kyoto · Gion, Higashiyama-ku' },
  { id: 'hours', label: 'Hours', value: 'Mon–Sat, 9:00–18:00 JST' },
]

export const footer: FooterColumn[] = [
  { id: 'journeys', title: 'Journeys', links: ['Spring', 'Autumn', 'Walking', 'Private trips'] },
  { id: 'kumo', title: 'Kumo', links: ['Our guides', 'Responsible travel', 'Journal', 'Contact'] },
  { id: 'plan', title: 'Plan', links: ['Visas', 'Rail passes', 'Insurance', 'FAQ'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.145 25), oklch(0.8 0.145 25))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 25), oklch(0.2 0.05 25))",
  "--ui-ring": "light-dark(oklch(0.52 0.145 25 / 0.24), oklch(0.8 0.145 25 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.145 25 / 0.7), oklch(0.8 0.145 25 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "6px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.145 25), oklch(0.8 0.145 25)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 25), oklch(0.2 0.05 25)); --ui-ring: light-dark(oklch(0.52 0.145 25 / 0.24), oklch(0.8 0.145 25 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.145 25 / 0.7), oklch(0.8 0.145 25 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 6px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
