// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Tidewater: an ocean conservation charity. Replace the name, the numbers and the events.
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const nav = [{ id: 'work', label: 'Our work' }, { id: 'volunteer', label: 'Volunteer' }, { id: 'reports', label: 'Reports' }]

export const impact = [
  { id: 'i1', value: 1840, label: 'Tonnes of plastic pulled out', suffix: ' t' },
  { id: 'i2', value: 62, label: 'Reefs replanted' },
  { id: 'i3', value: 12400, label: 'Volunteers this year' },
  { id: 'i4', value: 91, label: 'Of every pound spent at sea', suffix: '%' },
]

export const how = [
  { id: 'h1', title: 'Clean', text: 'Volunteers and two boats clear plastic from beaches and the shallows every weekend.' },
  { id: 'h2', title: 'Replant', text: 'Coral fragments grown in nurseries go back onto damaged reefs, one frame at a time.' },
  { id: 'h3', title: 'Protect', text: 'We work with fishing towns to set no-take zones that the towns themselves enforce.' },
]

export const cleanups: EventItem[] = [
  { id: 'e1', title: 'Beach clean · Porthcurno', date: '2027-01-16', time: '09:00', place: 'Porthcurno, Cornwall', seats: 40, hue: 200 },
  { id: 'e2', title: 'Reef nursery day', date: '2027-01-30', time: '08:30', place: 'Lembongan, Bali', seats: 6, hue: 170 },
  { id: 'e3', title: 'Talk: what the tide brings in', date: '2027-02-04', time: '19:00 GMT', place: '', online: true, hue: 230 },
  { id: 'e4', title: 'Harbour clean · Leith', date: '2027-02-13', time: '10:00', place: 'Leith, Edinburgh', seats: 25, hue: 210 },
]

export const crew = [
  { id: 'c1', name: 'Dr. Mara Quinn', role: 'Director', bio: 'Marine biologist; has dived on every reef we replant.' },
  { id: 'c2', name: 'Kofi Asante', role: 'Fieldwork', bio: 'Runs the boats, the volunteers and the barbecues after.' },
  { id: 'c3', name: 'Lina Ortiz', role: 'Communities', bio: 'Sits with fishing towns until the plan is theirs.' },
  { id: 'c4', name: 'Sam Reid', role: 'Science', bio: 'Counts fish for a living and publishes everything we find.' },
]

export const footer: FooterColumn[] = [
  { id: 'help', title: 'Help', links: ['Donate monthly', 'Volunteer', 'Fundraise', 'Corporate'] },
  { id: 'about', title: 'Tidewater', links: ['Our work', 'Annual report', 'Team', 'Contact'] },
  { id: 'legal', title: 'Legal', links: ['Charity no. 1192044', 'Privacy', 'Safeguarding', 'Terms'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.145 215), oklch(0.8 0.145 215))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 215), oklch(0.2 0.05 215))",
  "--ui-ring": "light-dark(oklch(0.52 0.145 215 / 0.24), oklch(0.8 0.145 215 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.145 215 / 0.7), oklch(0.8 0.145 215 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "16px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.145 215), oklch(0.8 0.145 215)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 215), oklch(0.2 0.05 215)); --ui-ring: light-dark(oklch(0.52 0.145 215 / 0.24), oklch(0.8 0.145 215 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.145 215 / 0.7), oklch(0.8 0.145 215 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 16px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
