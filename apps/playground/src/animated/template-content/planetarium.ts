// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Orrery: a city planetarium. Replace the shows, the exhibits and the memberships.
import type { EventItem } from '@uispace/core/blocks/events-list'

export const nav = [{ id: 'shows', label: 'Shows' }, { id: 'visit', label: 'Visit' }, { id: 'members', label: 'Members' }]

export const shows: EventItem[] = [
  { id: 's1', title: 'The Sky Tonight, live', date: '2027-01-08', time: '19:30', place: 'The Dome', seats: 34, hue: 250 },
  { id: 's2', title: 'Rings: a journey to Saturn', date: '2027-01-09', time: '14:00', place: 'The Dome', seats: 60, hue: 45 },
  { id: 's3', title: 'Telescope night on the roof', date: '2027-01-15', time: '21:00', place: 'Roof terrace', seats: 8, hue: 200 },
]

export const exhibits = [
  { id: 'e1', eyebrow: 'The orrery', title: 'A brass solar system, three storeys tall', text: 'Built in 1891, restored in 2024, and turning every hour on the hour.', points: ['Hourly demonstrations', 'Touch the gears'], bars: [30, 50, 70, 90, 70, 50, 30] },
  { id: 'e2', eyebrow: 'The dome', title: 'Twenty-one metres of sky', text: 'An 8K laser projector and two hundred reclining seats, under the city’s darkest ceiling.', points: ['Live shows nightly', 'Relaxed sessions'], bars: [20, 34, 48, 62, 78, 88, 96] },
]

export const team = [
  { id: 't1', name: 'Dr. Ada Mensah', role: 'Director', bio: 'Astronomer; spent four winters at the South Pole.' },
  { id: 't2', name: 'Felix Brandt', role: 'Show producer', bio: 'Renders every planet in the dome, and narrates most of them.' },
  { id: 't3', name: 'Rosa Klein', role: 'Orrery keeper', bio: 'Oils 1,200 gears every Monday.' },
  { id: 't4', name: 'Kenji Ito', role: 'Night sky guide', bio: 'Runs the roof telescopes; can find Andromeda with his eyes shut.' },
]

export const tiers = ['Friend', 'Explorer', 'Patron']

export const compare = [
  { feature: 'Free dome shows', values: ['2 a year', 'Unlimited', 'Unlimited'] },
  { feature: 'Guests', values: ['—', '1 per visit', '3 per visit'] },
  { feature: 'Telescope nights', values: ['—', '✓', '✓'] },
  { feature: 'Members’ preview evenings', values: ['✓', '✓', '✓'] },
  { feature: 'Name a seat in the dome', values: ['—', '—', '✓'] },
  { feature: 'Price a year', values: ['£35', '£70', '£240'] },
]

export const footer = [
  { id: 'visit', title: 'Visit', links: ['Shows', 'Tickets', 'Getting here', 'Accessibility'] },
  { id: 'learn', title: 'Learn', links: ['Schools', 'Courses', 'Sky guide', 'Podcast'] },
  { id: 'support', title: 'Support', links: ['Membership', 'Donate', 'Hire the dome', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.119 250), oklch(0.8 0.119 250))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 250), oklch(0.2 0.05 250))",
  "--ui-ring": "light-dark(oklch(0.52 0.119 250 / 0.24), oklch(0.8 0.119 250 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.119 250 / 0.7), oklch(0.8 0.119 250 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.119 250), oklch(0.8 0.119 250)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 250), oklch(0.2 0.05 250)); --ui-ring: light-dark(oklch(0.52 0.119 250 / 0.24), oklch(0.8 0.119 250 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.119 250 / 0.7), oklch(0.8 0.119 250 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
