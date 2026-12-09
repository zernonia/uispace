// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Stormfront: storm-chasing tours on the Great Plains. Replace the tours, the numbers and the answers.
import type { EventItem } from '@uiverse/core/blocks/events-list'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'

export const nav = [{ id: 'tours', label: 'Tours' }, { id: 'safety', label: 'Safety' }, { id: 'gallery', label: 'Gallery' }]

export const numbers = [
  { id: 'n1', value: 214, label: 'Tornadoes seen since 2012', suffix: '' },
  { id: 'n2', value: 16, label: 'Seasons on the Plains', suffix: '' },
  { id: 'n3', value: 0, label: 'Guests hurt, ever', suffix: '' },
  { id: 'n4', value: 4800, label: 'Average miles a tour', suffix: ' mi' },
]

export const how = [
  { id: 'h1', title: 'Forecast at breakfast', text: 'A meteorologist walks you through the models and picks the day’s target.' },
  { id: 'h2', title: 'Drive to the storm', text: 'Up to 500 miles in a van with live radar, snacks and a very good playlist.' },
  { id: 'h3', title: 'Watch from a safe distance', text: 'We stay south-east of the storm, with two escape roads, always.' },
]

export const tours: EventItem[] = [
  { id: 't1', title: 'Tour 1: Tornado Alley, 7 days', date: '2027-05-08', time: 'Oklahoma City', place: 'Departs OKC', seats: 2, hue: 50 },
  { id: 't2', title: 'Tour 4: Peak season, 10 days', date: '2027-05-29', time: 'Denver', place: 'Departs Denver', seats: 4, hue: 30 },
  { id: 't3', title: 'Tour 7: Lightning and supercells', date: '2027-06-19', time: 'Rapid City', place: 'Departs Rapid City', seats: 6, hue: 260 },
]

export const reviews = [
  { id: 'r1', quote: 'Saw a supercell rotate over a wheat field. Still have goosebumps.', name: 'Ellen B.', role: 'Tour 4, 2026', rating: 5 },
  { id: 'r2', quote: 'The forecasting talks were as good as the storms.', name: 'Raj P.', role: 'Tour 1, 2026', rating: 5 },
  { id: 'r3', quote: 'Never once felt unsafe. Felt very, very small.', name: 'Ingrid S.', role: 'Tour 7, 2025', rating: 5 },
  { id: 'r4', quote: 'Long drives, great company, three tornadoes.', name: 'Mike D.', role: 'Tour 2, 2026', rating: 5 },
  { id: 'r5', quote: 'The lightning photography night alone was worth it.', name: 'Yuki T.', role: 'Tour 7, 2026', rating: 5 },
  { id: 'r6', quote: 'Bring a pillow for the van. Book again next year.', name: 'Carla M.', role: 'Tour 4, 2025', rating: 4 },
]

export const faqs = [
  { id: 'q1', question: 'Will we definitely see a tornado?', answer: 'No one can promise that. In sixteen seasons, 82% of our tours have.' },
  { id: 'q2', question: 'Is it dangerous?', answer: 'Storms are, so we keep our distance. Every van has a meteorologist and a safety plan, and no guest has ever been hurt.' },
  { id: 'q3', question: 'What is included?', answer: 'Hotels, transport, forecasting and guiding. Meals are on you, usually at excellent diners.' },
  { id: 'q4', question: 'What if the weather is quiet?', answer: 'We chase what there is: lightning, hail and enormous skies. Some of our favourite days had no tornado at all.' },
]

export const footer: FooterColumn[] = [
  { id: 'tours', title: 'Tours', links: ['Dates', 'What to expect', 'Photography tours', 'Private vans'] },
  { id: 'safety', title: 'Safety', links: ['How we chase', 'Insurance', 'Our team', 'FAQ'] },
  { id: 'us', title: 'Stormfront', links: ['Gallery', 'Blog', 'Contact', 'Press'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.145 55), oklch(0.8 0.145 55))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 55), oklch(0.2 0.05 55))",
  "--ui-ring": "light-dark(oklch(0.52 0.145 55 / 0.24), oklch(0.8 0.145 55 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.145 55 / 0.7), oklch(0.8 0.145 55 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "6px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.145 55), oklch(0.8 0.145 55)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 55), oklch(0.2 0.05 55)); --ui-ring: light-dark(oklch(0.52 0.145 55 / 0.24), oklch(0.8 0.145 55 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.145 55 / 0.7), oklch(0.8 0.145 55 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 6px"
