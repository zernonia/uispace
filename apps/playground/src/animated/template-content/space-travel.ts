// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Orbital: tickets to space. Replace the brand, the copy and the numbers.
import type { EventItem } from '@uiverse/core/blocks/events-list'
import type { MegaMenu } from '@uiverse/core/blocks/navbar-mega'

export const menus: MegaMenu[] = [
  { id: 'trips', label: 'Trips', items: [
    { id: 'suborbital', title: 'Suborbital hop', text: 'Eleven minutes, four of them weightless', hue: 220 },
    { id: 'orbit', title: 'Three days in orbit', text: 'Sixteen sunrises a day', hue: 260 },
    { id: 'moon', title: 'Lunar flyby', text: 'Round the far side and home', hue: 40 },
    { id: 'station', title: 'Station stay', text: 'A week on Haven-1', hue: 190 },
  ] },
  { id: 'training', label: 'Training', items: [
    { id: 'centrifuge', title: 'Centrifuge days', text: 'Get used to 4g in a week', hue: 340 },
    { id: 'zero-g', title: 'Parabolic flights', text: 'Practise floating, then laughing', hue: 160 },
  ] },
]

export const numbers = [
  { id: 'n1', value: 214, label: 'Guests flown' },
  { id: 'n2', value: 100, label: 'Safe returns', suffix: '%' },
  { id: 'n3', value: 408, label: 'Kilometres up', suffix: ' km' },
  { id: 'n4', value: 16, label: 'Sunrises a day' },
]

export const journey = [
  { id: 'j1', eyebrow: 'Before', title: 'Six weeks of training, none of it boring', text: 'Centrifuge rides, zero-g flights and a crash course in eating soup through a straw.', points: ['Medical checks included', 'Bring a friend to training'], bars: [20, 35, 48, 60, 72, 85, 96] },
  { id: 'j2', eyebrow: 'Launch', title: 'Eight minutes to orbit', text: 'You feel the engines through the seat, then the quiet. The window is the size of a dinner plate and you will not look away.', points: ['Window seat for everyone', 'Live link to home'], bars: [10, 30, 55, 80, 95, 100, 100] },
  { id: 'j3', eyebrow: 'Home', title: 'A splashdown you will tell people about', text: 'Recovery ship, warm towels and a debrief with the crew who flew you.', points: ['Flight video and photos', 'A patch with your name'], bars: [100, 80, 60, 40, 25, 15, 8] },
]

export const launches: EventItem[] = [
  { id: 'l1', title: 'Suborbital hop · flight 31', date: '2027-01-18', time: '06:40 UTC', place: 'Spaceport Kiruna, Sweden', seats: 2, hue: 220 },
  { id: 'l2', title: 'Three days in orbit · Aurora', date: '2027-02-09', time: '04:15 UTC', place: 'Cape Canaveral, USA', seats: 4, hue: 260 },
  { id: 'l3', title: 'Virtual launch party', date: '2027-02-09', time: '04:00 UTC', place: '', online: true, hue: 300 },
  { id: 'l4', title: 'Lunar flyby · Selene', date: '2027-06-21', time: '22:10 UTC', place: 'Kourou, French Guiana', seats: 1, hue: 40 },
]

export const voices = [
  { id: 'v1', quote: 'I cried twice: once at the first sunrise, and once when they told me it was time to come home.', name: 'Ama Boateng', role: 'Flight 27' },
  { id: 'v2', quote: 'The training was harder than I expected and better than I hoped.', name: 'Jonas Weber', role: 'Aurora crew' },
  { id: 'v3', quote: 'You cannot unsee the Earth like that. I changed jobs when I got back.', name: 'Priya Nair', role: 'Flight 22' },
]

export const tiers = ['Hop', 'Orbit', 'Flyby']
export const compare = [
  { feature: 'Time weightless', values: ['4 min', '3 days', '6 days'] },
  { feature: 'Training', values: ['1 week', '6 weeks', '12 weeks'] },
  { feature: 'Window seat', values: [true, true, true] },
  { feature: 'Spacewalk', values: [false, 'Optional', 'Included'] },
  { feature: 'Bring a guest to launch', values: ['2', '6', '10'] },
]

export const footer = [
  { id: 'fly', title: 'Fly', links: ['Trips', 'Training', 'Launch dates', 'Gift a seat'] },
  { id: 'about', title: 'Orbital', links: ['Safety record', 'Crew', 'Careers', 'Press'] },
  { id: 'help', title: 'Help', links: ['Medical', 'Insurance', 'Contact', 'Terms'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.136 230), oklch(0.8 0.136 230))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 230), oklch(0.2 0.05 230))",
  "--ui-ring": "light-dark(oklch(0.52 0.136 230 / 0.24), oklch(0.8 0.136 230 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.136 230 / 0.7), oklch(0.8 0.136 230 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "6px",
  "--ui-font-sans": "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.136 230), oklch(0.8 0.136 230)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 230), oklch(0.2 0.05 230)); --ui-ring: light-dark(oklch(0.52 0.136 230 / 0.24), oklch(0.8 0.136 230 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.136 230 / 0.7), oklch(0.8 0.136 230 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 6px; --ui-font-sans: ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
