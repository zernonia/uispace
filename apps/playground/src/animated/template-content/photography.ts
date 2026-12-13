// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Afterlight: a landscape photographer's portfolio. Replace the stories and the prints.
import type { FeaturedPost } from '@uispace/core/blocks/blog-featured'
import type { BentoTile } from '@uispace/core/blocks/features-bento'
import type { ContactWay } from '@uispace/core/blocks/contact-split'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'stories', label: 'Stories' }, { id: 'prints', label: 'Prints' }, { id: 'workshops', label: 'Workshops' }]

export const stories: FeaturedPost[] = [
  { id: 's1', title: 'Forty mornings on the Isle of Skye', excerpt: 'Thirty-nine of them were grey. This is about the fortieth, and why I keep going back.', category: 'Story', date: 'Nov 30', minutes: 12, author: 'Elin Hart', hue: 25, image: photo('1504829857797-ddff29c27927', 900, 560) },
  { id: 's2', title: 'Chasing blue hour in Lofoten', excerpt: '', category: 'Story', date: 'Oct 12', minutes: 9, author: 'Elin Hart', hue: 220, image: photo('1508592931388-95bc7b61033d', 900, 560) },
  { id: 's3', title: 'My kit for a week in the hills', excerpt: '', category: 'Gear', date: 'Sep 28', minutes: 6, author: 'Elin Hart', hue: 140, image: photo('1533420896084-06d2bce5365f', 900, 560) },
  { id: 's4', title: 'Printing on cotton rag, explained', excerpt: '', category: 'Prints', date: 'Sep 3', minutes: 7, author: 'Elin Hart', hue: 40, image: photo('1669295384050-a1d4357bd1d7', 900, 560) },
]

export const offers: BentoTile[] = [
  { id: 'o1', size: 'wide', stat: '50', title: 'Editions per print', text: 'Signed, numbered, on archival cotton rag. Never reprinted.' },
  { id: 'o2', size: 'tall', stat: '6', title: 'People per workshop', text: 'Four days on Skye or in Lofoten, with time to make your own pictures.' },
  { id: 'o3', title: 'Commissions', text: 'Hotels, books and the occasional album cover.' },
  { id: 'o4', title: 'Licensing', text: 'Editorial and advertising, priced fairly.' },
]

export const words = [
  { id: 'w1', quote: 'Elin waits for the light like nobody I have worked with. The book sold out twice.', name: 'Marta Kowal', role: 'Editor, North Press' },
  { id: 'w2', quote: 'The workshop changed how I look, not just how I shoot.', name: 'David Ng', role: 'Workshop, Skye 2026' },
  { id: 'w3', quote: 'The print is in our hall and every guest stops in front of it.', name: 'Rosa Alvarez', role: 'Collector' },
]

export const ways: ContactWay[] = [
  { id: 'email', label: 'Email', value: 'studio@afterlight.photo' },
  { id: 'office', label: 'Studio', value: 'Portree, Isle of Skye' },
  { id: 'hours', label: 'Reply time', value: 'Within a week (I may be on a hill)' },
]

export const footer = [
  { id: 'work', title: 'Work', links: ['Stories', 'Prints', 'Books', 'Commissions'] },
  { id: 'learn', title: 'Learn', links: ['Workshops', 'Kit list', 'Newsletter'] },
  { id: 'elsewhere', title: 'Elsewhere', links: ['Instagram', 'Vero', 'Press', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.119 30), oklch(0.8 0.119 30))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 30), oklch(0.2 0.05 30))",
  "--ui-ring": "light-dark(oklch(0.52 0.119 30 / 0.24), oklch(0.8 0.119 30 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.119 30 / 0.7), oklch(0.8 0.119 30 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "4px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.119 30), oklch(0.8 0.119 30)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 30), oklch(0.2 0.05 30)); --ui-ring: light-dark(oklch(0.52 0.119 30 / 0.24), oklch(0.8 0.119 30 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.119 30 / 0.7), oklch(0.8 0.119 30 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 4px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
