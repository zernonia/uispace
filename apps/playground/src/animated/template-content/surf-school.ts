// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Swell: a surf school on the Atlantic coast. Replace the lessons, the coaches and the prices.
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const nav = [{ id: 'lessons', label: 'Lessons' }, { id: 'camps', label: 'Camps' }, { id: 'forecast', label: 'Forecast' }]

export const how = [
  { id: 'h1', title: 'Learn on the sand', text: 'Twenty minutes of paddling, popping up and reading the waves before anyone gets wet.' },
  { id: 'h2', title: 'Stand up in the white water', text: 'Soft boards, waist-deep water and a coach pushing you into your first wave.' },
  { id: 'h3', title: 'Paddle out the back', text: 'By day three most people catch an unbroken green wave on their own.' },
]

export const lessons: EventItem[] = [
  { id: 'l1', title: 'First wave, two hours', date: '2027-01-16', time: '09:00', place: 'Praia do Norte', seats: 3, hue: 200 },
  { id: 'l2', title: 'Weekend improver camp', date: '2027-01-23', time: '08:30', place: 'Ericeira', seats: 5, hue: 180 },
  { id: 'l3', title: 'Women’s week, five days', date: '2027-02-08', time: '09:00', place: 'Ericeira', seats: 2, hue: 330 },
]

export const coaches = [
  { id: 'c1', name: 'Rita Matos', role: 'Head coach', bio: 'Surfed for Portugal for six years; has taught 4,000 people to stand up.' },
  { id: 'c2', name: 'Tomás Ferreira', role: 'Coach, lifeguard', bio: 'Knows every sandbank between here and Peniche by heart.' },
  { id: 'c3', name: 'Jo Bennett', role: 'Coach, video analysis', bio: 'Films your waves from the beach and fixes your pop-up over coffee.' },
  { id: 'c4', name: 'Leo Kaas', role: 'Camps and kids', bio: 'Patient enough to teach nine-year-olds and their nervous parents.' },
]

export const reviews = [
  { id: 'r1', quote: 'Stood up on my third wave. Grinned for the rest of the week.', name: 'Amy C.', role: 'First lesson', rating: 5 },
  { id: 'r2', quote: 'The video sessions fixed a habit I had for ten years.', name: 'Marco D.', role: 'Improver camp', rating: 5 },
  { id: 'r3', quote: 'Small groups, warm wetsuits and coaches who actually watch you.', name: 'Sara N.', role: 'Women’s week', rating: 5 },
  { id: 'r4', quote: 'My kids ask about Leo every single day.', name: 'Pieter V.', role: 'Family lessons', rating: 5 },
  { id: 'r5', quote: 'Booked a lesson, stayed a fortnight.', name: 'Hugo L.', role: 'Weekend camp', rating: 5 },
  { id: 'r6', quote: 'The forecast notes in the app are better than the paid ones.', name: 'Ines R.', role: 'Member', rating: 4 },
]

export const plans = [
  { id: 'single', name: 'One lesson', monthly: 45, yearly: 45, blurb: 'Two hours, board and suit.', features: ['Soft board', 'Wetsuit', 'Photos of your waves'], cta: 'Book a lesson', per: 'per lesson' },
  { id: 'camp', name: 'Weekend camp', monthly: 190, yearly: 170, blurb: 'Four sessions and a video review.', features: ['4 sessions', 'Video analysis', 'Lunch on the beach', 'Board for the weekend'], cta: 'Book the camp', per: 'per weekend', featured: true },
  { id: 'member', name: 'Season member', monthly: 89, yearly: 69, blurb: 'Unlimited coached sessions.', features: ['Unlimited sessions', 'Board storage', 'Forecast notes', 'Member trips'], cta: 'Join', per: 'a month' },
]

export const footer: FooterColumn[] = [
  { id: 'surf', title: 'Surf', links: ['Lessons', 'Camps', 'Kids', 'Members'] },
  { id: 'plan', title: 'Plan', links: ['Forecast', 'Where to stay', 'Getting here', 'FAQ'] },
  { id: 'us', title: 'Swell', links: ['Coaches', 'Ocean safety', 'Contact', 'Jobs'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 200), oklch(0.8 0.153 200))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 200), oklch(0.2 0.05 200))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 200 / 0.24), oklch(0.8 0.153 200 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 200 / 0.7), oklch(0.8 0.153 200 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "20px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 200), oklch(0.8 0.153 200)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 200), oklch(0.2 0.05 200)); --ui-ring: light-dark(oklch(0.52 0.153 200 / 0.24), oklch(0.8 0.153 200 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 200 / 0.7), oklch(0.8 0.153 200 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 20px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
