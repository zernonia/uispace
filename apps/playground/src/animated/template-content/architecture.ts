// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Form & Field: an architecture practice. Replace the projects and the people.
import type { ProjectItem } from '@uispace/core/blocks/hero-projects'
import type { CaseMetric } from '@uispace/core/blocks/case-study'
import type { ListFeature } from '@uispace/core/blocks/features-list'
import type { Person } from '@uispace/core/blocks/team-members'
import type { Job } from '@uispace/core/blocks/careers-list'
import type { ContactWay } from '@uispace/core/blocks/contact-split'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=320&h=320&q=75&crop=faces`

export const nav = [{ id: 'projects', label: 'Projects' }, { id: 'practice', label: 'Practice' }, { id: 'contact', label: 'Contact' }]

export const projects: ProjectItem[] = [
  { id: 'larkhall', name: 'Larkhall Yard', text: '140 homes, Bristol', year: '2026', image: photo('1759899564526-ed590258cb4d', 1400, 1500), alt: 'Timber balconies stepping up to a corner against a blue sky' },
  { id: 'pinewood', name: 'Pine House', text: 'A house for four, Surrey', year: '2025', image: photo('1609319172668-8b4f021f3b7b', 1400, 1500), alt: 'A tall timber house standing among pine trunks' },
  { id: 'aula', name: 'The Aula', text: 'A school hall, Aarhus', year: '2024', image: photo('1584247793672-567c535a5e44', 1400, 1500), alt: 'A spiral stair lined in curved timber' },
  { id: 'lookout', name: 'Harbour Lookout', text: 'A public shelter, Bergen', year: '2023', image: photo('1630825568715-1a4f9405aeeb', 1400, 1500), alt: 'A folded timber room with triangular openings to the sky' },
]

export const visits = [
  { id: 'v1', eyebrow: 'Year zero', title: 'We walk before we draw', text: 'At Larkhall we spent a winter on an empty bus depot: where the wind came from, which wall the neighbours leaned on, where the ice stayed longest.', points: ['Every season, every hour', 'Drawings start in month ten'], image: photo('1715760374522-a609a0c2f65e', 1000, 750), alt: 'Looking down a corridor of a timber frame under construction' },
  { id: 'v2', eyebrow: 'Year five', title: 'And come back when it’s lived in', text: 'The stair everyone sits on was meant for walking up. We measured it, wrote it down, and built the next one wider.', points: ['Visits at one, three and five years', 'Published, including what went wrong'], image: photo('1628091376922-3dcf2b91409a', 1000, 750), alt: 'An outdoor timber stair rising beside a slatted wall' },
]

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
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "0px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.059 95), oklch(0.8 0.059 95)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 95), oklch(0.2 0.05 95)); --ui-ring: light-dark(oklch(0.52 0.059 95 / 0.24), oklch(0.8 0.059 95 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.059 95 / 0.7), oklch(0.8 0.059 95 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 0px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
