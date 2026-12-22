// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Inkwell: a printed quarterly about cities and the people in them. Replace the stories and the perks.
import type { FeaturedPost } from '@uispace/core/blocks/blog-featured'
import type { IssuePage } from '@uispace/core/blocks/hero-issue'
import type { BentoTile } from '@uispace/core/blocks/features-bento'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'issues', label: 'Issues' }, { id: 'stories', label: 'Stories' }, { id: 'subscribe', label: 'Subscribe' }]

export const pages: IssuePage[] = [
  { id: 'cover', kind: 'cover', image: photo('1558247975-9322a2a81bf1', 900, 1200), alt: 'A woman walking past a bus at night', kicker: 'Issue 24', title: 'Night shifts' },
  { id: 'contents', kind: 'text', kicker: 'Inside', title: 'Twelve stories, all after midnight', text: 'The last bus and who takes it. A bakery that opens when the bars close. What a crossing sounds like at three in the morning.' },
  { id: 'bread', kind: 'photo', image: photo('1509440159596-0249088772ff', 900, 1200), alt: 'Dark loaves dusted with flour' },
  { id: 'bakers', kind: 'text', kicker: 'Naples', title: 'The night bakers', text: 'By two the ovens are the only light on the street. Ciro has worked here for thirty-one years and has never once eaten bread that was more than an hour old.' },
  { id: 'crossing', kind: 'photo', image: photo('1555397430-57791c75748a', 900, 1200), alt: 'A city crossing lit by signs at night' },
  { id: 'back', kind: 'cover', image: photo('1608690158878-1a96b29b455b', 900, 1200), alt: 'A wet avenue lit pink and violet', kicker: 'Next issue', title: 'The first train' },
]

export const stories: FeaturedPost[] = [
  { id: 's3', title: 'A crossing, three in the morning', excerpt: 'Who is still walking, where they are going, and the man who sweeps up after them.', category: 'Issue 24', date: 'Nov 8', minutes: 12, author: 'Ruth Klein', hue: 220, image: photo('1555397430-57791c75748a', 900, 560) },
  { id: 's1', title: 'The night bakers of Naples', excerpt: 'Who makes the city’s bread between midnight and five, and why they would never do anything else.', category: 'Issue 24', date: 'Dec 1', minutes: 18, author: 'Giulia Russo', hue: 15, image: photo('1509440159596-0249088772ff', 900, 560) },
  { id: 's2', title: 'Everyone on the last number 11', excerpt: 'A photographer rode it every night for a year. Forty portraits, one bus.', category: 'Portfolio', date: 'Nov 20', minutes: 6, author: 'Tunde Ade', hue: 45, image: photo('1558247975-9322a2a81bf1', 900, 560) },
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
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "0px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 15), oklch(0.8 0.153 15)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 15), oklch(0.2 0.05 15)); --ui-ring: light-dark(oklch(0.52 0.153 15 / 0.24), oklch(0.8 0.153 15 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 15 / 0.7), oklch(0.8 0.153 15 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 0px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
