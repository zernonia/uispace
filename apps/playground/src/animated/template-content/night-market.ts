// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Lantern Row: a monthly night market. Replace the dates, the stalls and the traders.
import type { EventItem } from '@uiverse/core/blocks/events-list'
import type { Person } from '@uiverse/core/blocks/team-members'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'
// Portraits are from Unsplash (images.unsplash.com); swap in your own.
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=320&h=320&q=75&crop=faces`

export const nav = [{ id: 'nights', label: 'Market nights' }, { id: 'traders', label: 'Traders' }, { id: 'visit', label: 'Visit' }]

export const nights: EventItem[] = [
  { id: 'n1', title: 'Lunar New Year night', date: '2027-02-06', time: '17:00–23:00', place: 'Canal Yard, Manchester', seats: 0, hue: 15 },
  { id: 'n2', title: 'Spring lanterns', date: '2027-03-06', time: '17:00–23:00', place: 'Canal Yard, Manchester', seats: 120, hue: 40 },
  { id: 'n3', title: 'Lantern-making workshop', date: '2027-02-27', time: '14:00', place: 'The Arches', seats: 8, hue: 340 },
]

export const stalls = [
  { id: 's1', icon: '🥟', title: 'Forty food stalls', text: 'Dumplings, hoppers, arepas, bao and a very good churro van.' },
  { id: 's2', icon: '🏮', title: 'Two thousand lanterns', text: 'Hand-made by the traders and hung along the canal at dusk.' },
  { id: 's3', icon: '🎶', title: 'Live sets all night', text: 'A brass band at six, a DJ boat at nine.' },
  { id: 's4', icon: '🎨', title: 'Makers and printers', text: 'Ceramics, risograph prints and things you will not find online.' },
  { id: 's5', icon: '♿', title: 'Step-free and calm', text: 'Level paths, a quiet tent and seating along the water.' },
  { id: 's6', icon: '🐕', title: 'Dogs welcome', text: 'Water bowls at every bridge. Treats at stall 12.' },
]

export const traders: Person[] = [
  { id: 't1', name: 'Mei Chen', role: 'Dumpling Lane', bio: 'Hand-folds eight hundred dumplings before the gates open.', location: 'Stall 3', hue: 15, avatar: face('1614204424926-196a80bf0be8') },
  { id: 't2', name: 'Kwame Asare', role: 'Jollof & Smoke', bio: 'Cooks over wood; the queue is worth it.', location: 'Stall 18', hue: 30, avatar: face('1595211877493-41a4e5f236b3') },
  { id: 't3', name: 'Lucía Ortiz', role: 'Arepa Bar', bio: 'Venezuelan arepas and the best hot sauce on the canal.', location: 'Stall 22', hue: 50, avatar: face('1627161683077-e34782c24d81') },
  { id: 't4', name: 'Sam Rhodes', role: 'Paper & Light', bio: 'Makes the lanterns and teaches you to make one too.', location: 'Stall 40', hue: 340, avatar: face('1500648767791-00dcc994a43e') },
]

export const faqs = [
  { id: 'q1', question: 'Is it free to get in?', answer: 'Yes, always. The market is paid for by the traders’ pitch fees.' },
  { id: 'q2', question: 'Does it go ahead in the rain?', answer: 'Almost always. Most of the yard is covered, and the lanterns look better wet.' },
  { id: 'q3', question: 'Can I trade?', answer: 'We open applications three months before each night. Food, makers and music all welcome.' },
  { id: 'q4', question: 'Is it cashless?', answer: 'Mostly. A few stalls take cash, and there is a free cash machine by the gate.' },
]

export const footer: FooterColumn[] = [
  { id: 'market', title: 'Market', links: ['Next night', 'Traders', 'Map', 'Accessibility'] },
  { id: 'join', title: 'Join in', links: ['Trade with us', 'Volunteer', 'Workshops', 'Sponsors'] },
  { id: 'us', title: 'Lantern Row', links: ['About', 'Press', 'Contact', 'Lost property'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.179 20), oklch(0.8 0.179 20))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 20), oklch(0.2 0.05 20))",
  "--ui-ring": "light-dark(oklch(0.52 0.179 20 / 0.24), oklch(0.8 0.179 20 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.179 20 / 0.7), oklch(0.8 0.179 20 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "16px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.179 20), oklch(0.8 0.179 20)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 20), oklch(0.2 0.05 20)); --ui-ring: light-dark(oklch(0.52 0.179 20 / 0.24), oklch(0.8 0.179 20 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.179 20 / 0.7), oklch(0.8 0.179 20 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 16px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
