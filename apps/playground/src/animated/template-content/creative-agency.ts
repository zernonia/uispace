// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Monograph: a small creative agency. Replace the brand, the work and the people.
import type { CaseMetric } from '@uiverse/core/blocks/case-study'
import type { BentoTile } from '@uiverse/core/blocks/features-bento'
import type { Person } from '@uiverse/core/blocks/team-members'
import type { ContactWay } from '@uiverse/core/blocks/contact-split'
// Portraits are from Unsplash (images.unsplash.com); swap in your own.
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=320&h=320&q=75&crop=faces`

export const nav = [{ id: 'work', label: 'Work' }, { id: 'studio', label: 'Studio' }, { id: 'contact', label: 'Contact' }]
export const words = ['brands', 'launches', 'websites', 'motion']

export const results: CaseMetric[] = [
  { id: 'm1', value: 3, suffix: '×', label: 'pre-orders against forecast' },
  { id: 'm2', value: 41, suffix: '%', label: 'more time on site' },
  { id: 'm3', value: 6, suffix: ' weeks', label: 'from brief to launch' },
]

export const services: BentoTile[] = [
  { id: 's1', size: 'wide', stat: '01', title: 'Identity', text: 'Names, marks and the systems that hold them together.' },
  { id: 's2', size: 'tall', stat: '02', title: 'Motion', text: 'Logos that move, interfaces that feel alive, films that explain.' },
  { id: 's3', stat: '03', title: 'Web', text: 'Sites built to be changed by the people who own them.' },
  { id: 's4', stat: '04', title: 'Launch', text: 'The week everything goes live, handled.' },
]

export const people: Person[] = [
  { id: 'p1', name: 'Ines Rocha', role: 'Creative director', bio: 'Ran design at two record labels before starting Monograph.', location: 'Porto', hue: 0, avatar: face('1531746020798-e6953c6e8e04') },
  { id: 'p2', name: 'Felix Brandt', role: 'Motion', bio: 'Believes every logo wants to move, and is usually right.', location: 'Berlin', hue: 260, avatar: face('1560250097-0b93528c311a') },
  { id: 'p3', name: 'Yuki Tanaka', role: 'Type', bio: 'Draws custom letters for brands that want to sound like themselves.', location: 'Tokyo', hue: 200, avatar: face('1573497019940-1c28c88b4f3e') },
  { id: 'p4', name: 'Sam Okoro', role: 'Engineering', bio: 'Turns the designs into sites that load before you blink.', location: 'Lagos', hue: 140, avatar: face('1629425733761-caae3b5f2e50') },
]

export const voices = [
  { id: 't1', quote: 'They named us, drew us and launched us in six weeks. Pre-orders did the rest.', name: 'Clara Voss', role: 'Founder, Halcyon Audio' },
  { id: 't2', quote: 'The only agency that asked to meet our customers before showing us a single logo.', name: 'Ade Martins', role: 'CMO, Fieldhand' },
  { id: 't3', quote: 'Our site finally sounds like us.', name: 'Ren Ito', role: 'Head of brand, Parallax' },
]

export const ways: ContactWay[] = [
  { id: 'email', label: 'New work', value: 'hello@monograph.studio' },
  { id: 'office', label: 'Studio', value: 'Rua das Flores 48, Porto' },
  { id: 'hours', label: 'Reply time', value: 'Within two working days' },
]

export const footer = [
  { id: 'work', title: 'Work', links: ['Halcyon Audio', 'Fieldhand', 'Parallax', 'Archive'] },
  { id: 'studio', title: 'Studio', links: ['About', 'Process', 'Jobs', 'Journal'] },
  { id: 'follow', title: 'Follow', links: ['Instagram', 'Are.na', 'Vimeo', 'Newsletter'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 25), oklch(0.8 0.187 25))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 25), oklch(0.2 0.05 25))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 25 / 0.24), oklch(0.8 0.187 25 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 25 / 0.7), oklch(0.8 0.187 25 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "2px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 25), oklch(0.8 0.187 25)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 25), oklch(0.2 0.05 25)); --ui-ring: light-dark(oklch(0.52 0.187 25 / 0.24), oklch(0.8 0.187 25 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 25 / 0.7), oklch(0.8 0.187 25 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 2px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
