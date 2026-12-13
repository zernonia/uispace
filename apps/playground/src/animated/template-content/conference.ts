// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// ShaderConf: a two-day conference about graphics on the web. Replace the dates and the speakers.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { Person } from '@uispace/core/blocks/team-members'
// Portraits are from Unsplash (images.unsplash.com); swap in your own.
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=320&h=320&q=75&crop=faces`

export const menus: MegaMenu[] = [
  { id: 'programme', label: 'Programme', items: [
    { id: 'talks', title: 'Talks', text: 'Twenty-four, none longer than 25 minutes', hue: 300 },
    { id: 'workshops', title: 'Workshops', text: 'Hands-on, laptops open', hue: 200 },
    { id: 'jam', title: 'Shader jam', text: 'Overnight, with pizza and judges', hue: 40 },
  ] },
  { id: 'attend', label: 'Attend', items: [
    { id: 'venue', title: 'Venue', text: 'A former power station in Lisbon', hue: 160 },
    { id: 'travel', title: 'Travel and hotels', text: 'Discounts with our partners', hue: 240 },
  ] },
]

export const schedule: EventItem[] = [
  { id: 's1', title: 'Opening keynote: the GPU is a canvas', date: '2027-04-22', time: '09:30', place: 'Main hall', hue: 300 },
  { id: 's2', title: 'Workshop: signed distance fields from zero', date: '2027-04-22', time: '13:00', place: 'Studio B', seats: 8, hue: 200 },
  { id: 's3', title: 'Overnight shader jam', date: '2027-04-22', time: '20:00', place: 'Turbine hall', seats: 30, hue: 40 },
  { id: 's4', title: 'Livestream: all talks, free', date: '2027-04-23', time: '09:30 WEST', place: '', online: true, hue: 160 },
]

export const speakers: Person[] = [
  { id: 'p1', name: 'Inigo Vale', role: 'Raymarching', bio: 'Builds whole worlds in a single fragment shader and explains them with a whiteboard.', location: 'Barcelona', hue: 300, avatar: face('1500648767791-00dcc994a43e') },
  { id: 'p2', name: 'Mei Lin', role: 'WebGPU', bio: 'Shipped compute shaders to a hundred million browsers. Will tell you what broke.', location: 'Shanghai', hue: 200, avatar: face('1534528741775-53994a69daeb') },
  { id: 'p3', name: 'Oskar Berg', role: 'Generative art', bio: 'Plots shaders onto paper with a pen robot. Bring questions about ink.', location: 'Oslo', hue: 40, avatar: face('1506794778202-cad84cf45f1d') },
  { id: 'p4', name: 'Amaka Eze', role: 'Real-time VFX', bio: 'Makes explosions for games, then makes them run on phones.', location: 'Lagos', hue: 160, avatar: face('1632765854612-9b02b6ec2b15') },
]

export const tickets = [
  { id: 'online', name: 'Online', monthly: 0, yearly: 0, blurb: 'Every talk, live and free.', features: ['Livestream', 'Chat with speakers', 'Recordings'], cta: 'Register' },
  { id: 'conf', name: 'Conference', monthly: 290, yearly: 290, blurb: 'Two days in Lisbon.', features: ['All talks', 'Lunch both days', 'The jam', 'Party at the river'], featured: true, cta: 'Get a ticket' },
  { id: 'workshop', name: 'Conference + workshop', monthly: 490, yearly: 490, blurb: 'Add a hands-on day.', features: ['Everything in Conference', 'One workshop', 'Speaker dinner'], cta: 'Get both' },
]

export const faqs = [
  { id: 'q1', question: 'Do I need to know GLSL?', answer: 'No. Half the talks are for people who have never written a shader, and the first workshop starts from a blank canvas.' },
  { id: 'q2', question: 'Is there a code of conduct?', answer: 'Yes, and it is enforced. Our safety team is on site and reachable by phone all weekend.' },
  { id: 'q3', question: 'Can I get a refund?', answer: 'In full until March 1, then transfer your ticket to anyone for free.' },
  { id: 'q4', question: 'Are there diversity tickets?', answer: 'Sixty free tickets with travel grants. Apply by February 1.' },
]

export const footer = [
  { id: 'conf', title: 'ShaderConf', links: ['Programme', 'Speakers', 'Venue', 'Code of conduct'] },
  { id: 'get', title: 'Get involved', links: ['Sponsor', 'Volunteer', 'Speak in 2028', 'Press'] },
  { id: 'past', title: 'Past years', links: ['2026 talks', '2025 talks', 'Jam winners', 'Photos'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.196 305), oklch(0.8 0.196 305))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 305), oklch(0.2 0.05 305))",
  "--ui-ring": "light-dark(oklch(0.52 0.196 305 / 0.24), oklch(0.8 0.196 305 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.196 305 / 0.7), oklch(0.8 0.196 305 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.196 305), oklch(0.8 0.196 305)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 305), oklch(0.2 0.05 305)); --ui-ring: light-dark(oklch(0.52 0.196 305 / 0.24), oklch(0.8 0.196 305 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.196 305 / 0.7), oklch(0.8 0.196 305 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
