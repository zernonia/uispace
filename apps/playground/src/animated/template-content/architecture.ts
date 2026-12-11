// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Form & Field: an architecture practice. Replace the projects and the people.
import type { CaseMetric } from '@uiverse/core/blocks/case-study'
import type { ListFeature } from '@uiverse/core/blocks/features-list'
import type { Person } from '@uiverse/core/blocks/team-members'
import type { Job } from '@uiverse/core/blocks/careers-list'
import type { ContactWay } from '@uiverse/core/blocks/contact-split'
// Portraits are from Unsplash (images.unsplash.com); swap in your own.
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=320&h=320&q=75&crop=faces`

export const nav = [{ id: 'projects', label: 'Projects' }, { id: 'practice', label: 'Practice' }, { id: 'contact', label: 'Contact' }]

export const results: CaseMetric[] = [
  { id: 'm1', value: 72, suffix: '%', label: 'less embodied carbon than a concrete frame' },
  { id: 'm2', value: 140, label: 'homes, built in timber' },
  { id: 'm3', value: 0, label: 'gas connections' },
]

export const principles: ListFeature[] = [
  { id: 'p1', title: 'Start with what is already there', text: 'Every project begins with a year of walking the site, at every hour and in every season.' },
  { id: 'p2', title: 'Build in timber, wherever we can', text: 'Cross-laminated timber frames, sourced within 600 km, designed to be taken apart.', tag: 'Low carbon' },
  { id: 'p3', title: 'Design the edges', text: 'Thresholds, stairs and windowsills are where people live. We draw them first.' },
  { id: 'p4', title: 'Stay after it opens', text: 'We return at one, three and five years, and publish what worked and what did not.', tag: 'Open' },
]

export const people: Person[] = [
  { id: 'a1', name: 'Elsa Lind', role: 'Founding partner', bio: 'Builds in timber, teaches at the Bartlett, owns a lot of pencils.', location: 'London', hue: 30, avatar: face('1580489944761-15a19d654956') },
  { id: 'a2', name: 'Kwame Mensah', role: 'Partner', bio: 'Housing, schools and anything with a courtyard.', location: 'London', hue: 150, avatar: face('1500648767791-00dcc994a43e') },
  { id: 'a3', name: 'Haruto Mori', role: 'Associate', bio: 'Details, joints and the thousand drawings nobody sees.', location: 'Copenhagen', hue: 210, avatar: face('1506794778202-cad84cf45f1d') },
  { id: 'a4', name: 'Bea Costa', role: 'Landscape', bio: 'Plants the gardens before the buildings go up.', location: 'Lisbon', hue: 100, avatar: face('1534528741775-53994a69daeb') },
]

export const roles: Job[] = [
  { id: 'r1', title: 'Project architect, housing', team: 'Architecture', location: 'London', isNew: true },
  { id: 'r2', title: 'Part II architectural assistant', team: 'Architecture', location: 'London' },
  { id: 'r3', title: 'Landscape designer', team: 'Landscape', location: 'London or Lisbon' },
]

export const ways: ContactWay[] = [
  { id: 'email', label: 'Projects', value: 'studio@formandfield.co' },
  { id: 'office', label: 'Studio', value: '12 Clerkenwell Close, London' },
  { id: 'hours', label: 'Open studio', value: 'First Friday of the month' },
]

export const footer = [
  { id: 'projects', title: 'Projects', links: ['Housing', 'Schools', 'Workplaces', 'Gardens'] },
  { id: 'practice', title: 'Practice', links: ['Approach', 'People', 'Research', 'Jobs'] },
  { id: 'elsewhere', title: 'Elsewhere', links: ['Instagram', 'Lectures', 'Press', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.059 95), oklch(0.8 0.059 95))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 95), oklch(0.2 0.05 95))",
  "--ui-ring": "light-dark(oklch(0.52 0.059 95 / 0.24), oklch(0.8 0.059 95 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.059 95 / 0.7), oklch(0.8 0.059 95 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "0px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.059 95), oklch(0.8 0.059 95)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 95), oklch(0.2 0.05 95)); --ui-ring: light-dark(oklch(0.52 0.059 95 / 0.24), oklch(0.8 0.059 95 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.059 95 / 0.7), oklch(0.8 0.059 95 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 0px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
