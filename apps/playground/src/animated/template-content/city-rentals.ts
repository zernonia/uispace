// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Skyline: homes to rent in cities that move fast. Replace the cities and the copy.
import type { CompareRow } from '@uiverse/core/blocks/features-compare'
import type { ContactWay } from '@uiverse/core/blocks/contact-split'

export const nav = [{ id: 'rent', label: 'Rent' }, { id: 'landlords', label: 'Landlords' }, { id: 'cities', label: 'Cities' }]
export const examples = ['two-bed near a park in Lisbon', 'studio with a balcony, Berlin', 'pet-friendly loft in Kuala Lumpur', 'flat share under €900']
export const popular = ['Lisbon', 'Berlin', 'Kuala Lumpur', 'Mexico City', 'Seoul']

export const versus: CompareRow[] = [
  { id: 'v1', label: 'Every home visited by us', us: true, them: false },
  { id: 'v2', label: 'Video tours', us: true, them: 'Sometimes' },
  { id: 'v3', label: 'Deposit held safely', us: true, them: true },
  { id: 'v4', label: 'Agency fee', us: '€0', them: '1 month' },
  { id: 'v5', label: 'Sign the lease online', us: true, them: false },
]

export const perks = [
  { id: 'p1', icon: '🏙', title: 'Verified homes', text: 'We visit every flat before it is listed, and photograph it ourselves.' },
  { id: 'p2', icon: '🎥', title: 'Live video tours', text: 'Walk through with our team on a call and ask to see the bathroom.' },
  { id: 'p3', icon: '🧾', title: 'No agency fees', text: 'Landlords pay us. You pay rent and a deposit, nothing else.' },
  { id: 'p4', icon: '🔑', title: 'Keys in a week', text: 'Apply, sign and move in, all from your phone.' },
  { id: 'p5', icon: '🛟', title: 'Help after you move', text: 'Broken boiler? Message us; we chase the landlord.' },
  { id: 'p6', icon: '🌍', title: 'Twelve cities', text: 'Moving abroad? Same app, same rules, local team.' },
]

export const reviews = [
  { id: 'r1', quote: 'Found a flat in Lisbon from London in four days. It was exactly like the video.', name: 'Grace Okafor', role: 'Moved to Lisbon', rating: 5 },
  { id: 'r2', quote: 'No agency fee saved me a month of rent in Berlin.', name: 'Matteo Ricci', role: 'Moved to Berlin', rating: 5 },
  { id: 'r3', quote: 'When the shower broke they sorted it in two days. Never had that with a landlord.', name: 'Aiko Tan', role: 'Kuala Lumpur', rating: 5 },
]

export const ways: ContactWay[] = [
  { id: 'email', label: 'Email', value: 'hello@skyline.homes' },
  { id: 'office', label: 'Offices', value: 'Lisbon · Berlin · Kuala Lumpur' },
  { id: 'hours', label: 'Chat', value: 'Every day, 8:00–22:00 local' },
]

export const footer = [
  { id: 'rent', title: 'Rent', links: ['Search', 'Cities', 'How it works', 'Guides'] },
  { id: 'landlords', title: 'Landlords', links: ['List a home', 'Pricing', 'Management', 'Login'] },
  { id: 'company', title: 'Skyline', links: ['About', 'Careers', 'Press', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.162 70), oklch(0.8 0.162 70))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 70), oklch(0.2 0.05 70))",
  "--ui-ring": "light-dark(oklch(0.52 0.162 70 / 0.24), oklch(0.8 0.162 70 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.162 70 / 0.7), oklch(0.8 0.162 70 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "12px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.162 70), oklch(0.8 0.162 70)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 70), oklch(0.2 0.05 70)); --ui-ring: light-dark(oklch(0.52 0.162 70 / 0.24), oklch(0.8 0.162 70 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.162 70 / 0.7), oklch(0.8 0.162 70 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 12px"
