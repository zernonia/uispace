// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Inkwell: a printed quarterly about cities and the people in them. Replace the stories and the perks.
import type { FeaturedPost } from '@uiverse/core/blocks/blog-featured'
import type { BentoTile } from '@uiverse/core/blocks/features-bento'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'issues', label: 'Issues' }, { id: 'stories', label: 'Stories' }, { id: 'subscribe', label: 'Subscribe' }]

export const stories: FeaturedPost[] = [
  { id: 's1', title: 'The night bakers of Naples', excerpt: 'Who makes the city’s bread between midnight and five, and why they would never do anything else.', category: 'Issue 24', date: 'Dec 1', minutes: 18, author: 'Giulia Russo', hue: 15, image: photo('1509440159596-0249088772ff', 900, 560) },
  { id: 's2', title: 'Every bus stop in Lagos, drawn by hand', excerpt: 'An illustrator, a notebook and 1,400 stops.', category: 'Portfolio', date: 'Nov 20', minutes: 6, author: 'Tunde Ade', hue: 45, image: photo('1541702467897-41915a07d3a7', 900, 560) },
  { id: 's3', title: 'The last lift operator in New York', excerpt: 'Forty-one years going up and down, and the stories he heard.', category: 'Issue 24', date: 'Nov 8', minutes: 12, author: 'Ruth Klein', hue: 220, image: photo('1535391879778-3bae11d29a24', 900, 560) },
]

export const perks: BentoTile[] = [
  { id: 'p1', size: 'wide', stat: '196', title: 'Pages, four times a year', text: 'Printed on uncoated paper in Verona, with a cover you will want to frame.' },
  { id: 'p2', stat: '0', title: 'Adverts', text: 'Paid for by readers, and only readers.' },
  { id: 'p3', stat: '24', title: 'Back issues', text: 'All of them, online, for subscribers.' },
  { id: 'p4', size: 'wide', stat: '12', title: 'Reader nights a year', text: 'Talks, walks and the occasional party in the cities we write about.' },
]

export const words = [
  { id: 'w1', quote: 'The best-looking magazine on my shelf, and the one I actually finish.', name: 'Kate M.', role: 'Subscriber since issue 3' },
  { id: 'w2', quote: 'Inkwell treats cities like characters. Nobody else writes like this.', name: 'The Paper Review', role: 'Review' },
  { id: 'w3', quote: 'I bought a gift subscription for everyone I love. Twice.', name: 'Aziz R.', role: 'Subscriber' },
]

export const footer: FooterColumn[] = [
  { id: 'read', title: 'Read', links: ['Latest issue', 'Back issues', 'Stories', 'Portfolio'] },
  { id: 'buy', title: 'Buy', links: ['Subscribe', 'Gift', 'Stockists', 'Single issues'] },
  { id: 'us', title: 'Inkwell', links: ['Write for us', 'Reader nights', 'Contact', 'Press'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 15), oklch(0.8 0.153 15))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 15), oklch(0.2 0.05 15))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 15 / 0.24), oklch(0.8 0.153 15 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 15 / 0.7), oklch(0.8 0.153 15 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "0px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 15), oklch(0.8 0.153 15)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 15), oklch(0.2 0.05 15)); --ui-ring: light-dark(oklch(0.52 0.153 15 / 0.24), oklch(0.8 0.153 15 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 15 / 0.7), oklch(0.8 0.153 15 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 0px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
