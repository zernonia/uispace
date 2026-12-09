// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Pixel Forge: an indie game studio. Replace the brand, the copy and the numbers.
import type { Person } from '@uiverse/core/blocks/team-members'
import type { Job } from '@uiverse/core/blocks/careers-list'
import type { FeaturedPost } from '@uiverse/core/blocks/blog-featured'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'

export const words = ['weird', 'cosy', 'fast', 'hand-made']

export const games = [
  { id: 'drift', icon: '🏎', title: 'Neon Drift', text: 'An arcade racer through a city that rebuilds itself every lap.', points: ['Wishlist on Steam', '4.8 on Switch', 'Online leagues'] },
  { id: 'moss', icon: '🌿', title: 'Moss & Marrow', text: 'A gardening game about a forest that remembers what you planted.', points: ['Out now', 'Overwhelmingly positive', 'Co-op for two'] },
  { id: 'tide', icon: '🌊', title: 'Low Tide', text: 'A puzzle game played only when the sea goes out. Coming 2027.', points: ['Demo on itch.io', 'Hand-painted levels', 'No timers, ever'] },
]

export const crew: Person[] = [
  { id: 'c1', name: 'Rui Tavares', role: 'Director', bio: 'Made his first game on a graphing calculator and has not stopped.', location: 'Lisbon', hue: 280 },
  { id: 'c2', name: 'Mina Park', role: 'Art lead', bio: 'Paints every background by hand, then argues with the shader until it looks the same.', location: 'Seoul', hue: 330 },
  { id: 'c3', name: 'Theo Grant', role: 'Audio', bio: 'Records rain in car parks for a living. Mostly legally.', location: 'Glasgow', hue: 200 },
  { id: 'c4', name: 'Aya Sato', role: 'Engineering', bio: 'Keeps Neon Drift at 120 fps on a five-year-old laptop.', location: 'Osaka', hue: 150 },
]

export const roles: Job[] = [
  { id: 'gp', title: 'Gameplay programmer', team: 'Engineering', location: 'Remote (EU)', isNew: true },
  { id: 'ta', title: 'Technical artist', team: 'Art', location: 'Lisbon or remote' },
  { id: 'cm', title: 'Community manager', team: 'Community', location: 'Remote' },
  { id: 'qa', title: 'QA lead', team: 'Engineering', location: 'Remote (EU)' },
]

export const devlog: FeaturedPost[] = [
  { id: 'd1', title: 'How the city in Neon Drift rebuilds itself', excerpt: 'Two hundred tiles, one rule and a lot of late nights: the procedural city, explained with gifs.', category: 'Devlog', date: 'Dec 2', minutes: 11, author: 'Aya Sato', hue: 280 },
  { id: 'd2', title: 'Recording rain for Low Tide', excerpt: '', category: 'Audio', date: 'Nov 21', minutes: 6, author: 'Theo Grant', hue: 200 },
  { id: 'd3', title: 'Painting 400 backgrounds by hand', excerpt: '', category: 'Art', date: 'Nov 8', minutes: 8, author: 'Mina Park', hue: 330 },
  { id: 'd4', title: 'What a year of Moss & Marrow taught us', excerpt: '', category: 'Studio', date: 'Oct 30', minutes: 9, author: 'Rui Tavares', hue: 140 },
]

export const footer: FooterColumn[] = [
  { id: 'games', title: 'Games', links: ['Neon Drift', 'Moss & Marrow', 'Low Tide', 'Press kits'] },
  { id: 'studio', title: 'Studio', links: ['About', 'Careers', 'Devlog', 'Contact'] },
  { id: 'play', title: 'Play', links: ['Steam', 'Switch', 'itch.io', 'Discord'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.196 320), oklch(0.8 0.196 320))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 320), oklch(0.2 0.05 320))",
  "--ui-ring": "light-dark(oklch(0.52 0.196 320 / 0.24), oklch(0.8 0.196 320 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.196 320 / 0.7), oklch(0.8 0.196 320 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "4px",
  "--ui-font-sans": "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.196 320), oklch(0.8 0.196 320)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 320), oklch(0.2 0.05 320)); --ui-ring: light-dark(oklch(0.52 0.196 320 / 0.24), oklch(0.8 0.196 320 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.196 320 / 0.7), oklch(0.8 0.196 320 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 4px; --ui-font-sans: ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
