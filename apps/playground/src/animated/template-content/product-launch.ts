// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Halo 2.0: a calendar app's launch. Replace the brand, the copy and the dates.
import type { ShowcaseItem } from '@uispace/core/blocks/features-showcase'

export const nav = [{ id: 'whats-new', label: 'What’s new' }, { id: 'download', label: 'Download' }, { id: 'teams', label: 'For teams' }]

const week = { name: 'Halo', url: 'halo.app/week', nav: ['Today', 'Week', 'Focus', 'People', 'Settings'], active: 'Week', heading: 'Week of June 9', columns: ['Event', 'When', 'With'] }

export const screens: ShowcaseItem[] = [
  { id: 'focus', title: 'Focus blocks that defend themselves', text: 'Halo moves meetings around your deep work instead of through it, and tells people why.', screen: { ...week, active: 'Focus', heading: 'Protected this week', action: 'Add block', stats: [{ label: 'Focus booked', value: '14h', delta: '+5h' }, { label: 'Meetings moved', value: '6' }, { label: 'Declined for you', value: '2' }], rows: [{ id: 'a', cells: ['Write launch post', 'Mon 9–12', 'Just you'], status: 'Guarded', tone: 'accent' }, { id: 'b', cells: ['Design review', 'Mon 14:00', 'Ama, Rui'], status: 'Moved', tone: 'warn' }, { id: 'c', cells: ['Pricing model', 'Tue 9–11', 'Just you'], status: 'Guarded', tone: 'accent' }] } },
  { id: 'people', title: 'Time zones, solved for you', text: 'Pick people, not hours. Halo finds the slot that is lunch for nobody and midnight for nobody.', screen: { ...week, active: 'People', heading: 'Find a time · 4 people', action: 'Send', rows: [{ id: 'a', cells: ['Thu 16:00 KL', '09:00 Lisbon', 'Ama, Rui, Jo'], status: 'Best', tone: 'good' }, { id: 'b', cells: ['Thu 21:00 KL', '14:00 Lisbon', 'Ama, Rui'], status: 'Late for 1', tone: 'warn' }, { id: 'c', cells: ['Fri 08:00 KL', '01:00 Lisbon', 'Everyone'], status: 'Midnight', tone: 'bad' }] } },
  { id: 'today', title: 'A morning brief, not a wall of events', text: 'Three things that matter today, what to read before each meeting and when you can leave.', screen: { ...week, active: 'Today', heading: 'Tuesday, June 10', action: 'Plan day', rows: [{ id: 'a', cells: ['Standup', '09:30 · 15m', 'Team'], status: 'Skip ok', tone: 'neutral' }, { id: 'b', cells: ['Investor update', '11:00 · 45m', 'Hana Ito'], status: 'Prep 2 docs', tone: 'warn' }, { id: 'c', cells: ['Gym', '18:00 · 1h', 'Just you'], status: 'Leave 17:40', tone: 'good' }] } },
]

export const details = [
  { id: 'r1', eyebrow: 'Speed', title: 'Opens before your coffee machine finishes', text: 'Halo 2.0 is rewritten from scratch. A year of events loads in under 80ms on a five-year-old laptop.', points: ['Local-first, syncs in the background', 'Works on a plane'], bars: [100, 82, 60, 41, 30, 22, 14] },
  { id: 'r2', eyebrow: 'Calm', title: 'Fewer notifications, not louder ones', text: 'One nudge five minutes before you need to move. Everything else waits for the morning brief.', points: ['Smart leave-now alerts', 'Silent by default'], bars: [90, 70, 56, 40, 31, 20, 12] },
]

export const testimonials = [
  { id: 't1', quote: 'I have had four meetings moved out of my focus time this week and I didn’t write a single email about it.', name: 'Ama Boateng', role: 'Product designer' },
  { id: 't2', quote: 'The time-zone finder ended a three-week Slack thread in one click.', name: 'Rui Tavares', role: 'Engineering manager' },
  { id: 't3', quote: 'The morning brief is the first calendar feature that made me do less, not more.', name: 'Hana Ito', role: 'Founder' },
  { id: 't4', quote: 'Opened it on a train with no signal. Everything was there.', name: 'Jo Adeyemi', role: 'Consultant' },
]

export const faqs = [
  { id: 'q1', question: 'Is Halo 2.0 a free update?', answer: 'Yes, for everyone on Halo 1. Your calendars, colours and focus rules come with you.' },
  { id: 'q2', question: 'Which calendars does it work with?', answer: 'Google, Outlook, iCloud and any CalDAV server. Mix them; Halo shows one week.' },
  { id: 'q3', question: 'When does it launch?', answer: 'The countdown above is the honest answer. Reminders go out the minute it’s live.' },
  { id: 'q4', question: 'Does it work offline?', answer: 'Completely. Changes sync when you’re back online, and conflicts are shown, not guessed.' },
  { id: 'q5', question: 'Is there a team plan?', answer: 'Halo for Teams adds shared focus rules and a time-zone map for the whole company.' },
]

export const footer = [
  { id: 'halo', title: 'Halo', links: ['Download', 'What’s new', 'Pricing', 'Teams'] },
  { id: 'help', title: 'Help', links: ['Guides', 'Import', 'Shortcuts', 'Contact'] },
  { id: 'company', title: 'Company', links: ['About', 'Press kit', 'Privacy'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 42), oklch(0.8 0.170 42))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 42), oklch(0.2 0.05 42))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 42 / 0.24), oklch(0.8 0.170 42 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 42 / 0.7), oklch(0.8 0.170 42 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "18px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 42), oklch(0.8 0.170 42)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 42), oklch(0.2 0.05 42)); --ui-ring: light-dark(oklch(0.52 0.170 42 / 0.24), oklch(0.8 0.170 42 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 42 / 0.7), oklch(0.8 0.170 42 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 18px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
