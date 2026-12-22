// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Halo 2.0: a calendar app's launch. Replace the brand, the copy and the dates.
import type { BentoCard } from '@uispace/core/blocks/bento-product'
import type { CalendarEvent, CalendarInvite } from '@uispace/core/blocks/hero-calendar'
import type { ShowcaseItem } from '@uispace/core/blocks/features-showcase'

export const nav = [{ id: 'whats-new', label: 'What’s new' }, { id: 'download', label: 'Download' }, { id: 'teams', label: 'For teams' }]

const app = { name: 'Halo', url: 'halo.app/week', nav: ['Today', 'Week', 'Focus', 'People', 'Settings'], active: 'Week', heading: 'Week of June 9', columns: ['Event', 'When', 'With'] }

export const screens: ShowcaseItem[] = [
  { id: 'focus', title: 'Focus blocks that defend themselves', text: 'Halo moves meetings around your deep work instead of through it, and tells people why.', screen: { ...app, active: 'Focus', heading: 'Protected this week', action: 'Add block', stats: [{ label: 'Focus booked', value: '14h', delta: '+5h' }, { label: 'Meetings moved', value: '6' }, { label: 'Declined for you', value: '2' }], rows: [{ id: 'a', cells: ['Write launch post', 'Mon 9–12', 'Just you'], status: 'Guarded', tone: 'accent' }, { id: 'b', cells: ['Design review', 'Mon 14:00', 'Ama, Rui'], status: 'Moved', tone: 'warn' }, { id: 'c', cells: ['Pricing model', 'Tue 9–11', 'Just you'], status: 'Guarded', tone: 'accent' }] } },
  { id: 'people', title: 'Time zones, solved for you', text: 'Pick people, not hours. Halo finds the slot that is lunch for nobody and midnight for nobody.', screen: { ...app, active: 'People', heading: 'Find a time · 4 people', action: 'Send', rows: [{ id: 'a', cells: ['Thu 16:00 KL', '09:00 Lisbon', 'Ama, Rui, Jo'], status: 'Best', tone: 'good' }, { id: 'b', cells: ['Thu 21:00 KL', '14:00 Lisbon', 'Ama, Rui'], status: 'Late for 1', tone: 'warn' }, { id: 'c', cells: ['Fri 08:00 KL', '01:00 Lisbon', 'Everyone'], status: 'Midnight', tone: 'bad' }] } },
  { id: 'today', title: 'A morning brief, not a wall of events', text: 'Three things that matter today, what to read before each meeting and when you can leave.', screen: { ...app, active: 'Today', heading: 'Tuesday, June 10', action: 'Plan day', rows: [{ id: 'a', cells: ['Standup', '09:30 · 15m', 'Team'], status: 'Skip ok', tone: 'neutral' }, { id: 'b', cells: ['Investor update', '11:00 · 45m', 'Hana Ito'], status: 'Prep 2 docs', tone: 'warn' }, { id: 'c', cells: ['Gym', '18:00 · 1h', 'Just you'], status: 'Leave 17:40', tone: 'good' }] } },
]

export const week: CalendarEvent[] = [
  { id: 'write', title: 'Write', day: 0, start: 9, length: 3, kind: 'focus' },
  { id: 'design', title: 'Design', day: 1, start: 13, length: 3, kind: 'focus' },
  { id: 'think', title: 'Think', day: 2, start: 9, length: 2.5, kind: 'focus' },
  { id: 'build', title: 'Build', day: 3, start: 13, length: 4, kind: 'focus' },
  { id: 'plan', title: 'Plan the month', day: 4, start: 9, length: 2, kind: 'focus' },
  { id: 'standup', title: 'Standup', day: 1, start: 9.5, length: 0.5, kind: 'meeting', who: 'Team' },
  { id: 'lunch', title: 'Lunch with Rui', day: 0, start: 12.5, length: 1, kind: 'meeting', who: 'Rui' },
  { id: 'crit', title: 'Design crit', day: 2, start: 14, length: 1, kind: 'meeting', who: 'Ama, Jo' },
  { id: 'hana', title: 'Investor call', day: 3, start: 10, length: 1, kind: 'meeting', who: 'Hana' },
  { id: 'demo', title: 'Demo', day: 4, start: 15, length: 1, kind: 'meeting', who: 'Everyone' },
]
export const invites: CalendarInvite[] = [
  { id: 'sync', title: 'Quick sync', length: 1, who: 'Ama' },
  { id: 'pricing', title: 'Pricing review', length: 1, who: 'Jo' },
  { id: 'brain', title: 'Pick your brain', length: 1, who: 'Marcus' },
  { id: 'hiring', title: 'Hiring chat', length: 1, who: 'Rui' },
]

export const bento: BentoCard[] = [
  { id: 'fast', eyebrow: 'SPEED', title: 'A year of events, before you blink', text: 'Rewritten from scratch and stored on your machine, so it opens on a plane too.', kind: 'metric', value: 80, suffix: ' ms', caption: 'to open, on a five-year-old laptop' },
  { id: 'type', eyebrow: 'KEYBOARD', title: 'Type it like you’d say it', text: 'Halo reads the day, the time and the person.', kind: 'command', query: 'lunch rui thursday', lines: [{ id: 'a', label: 'Lunch with Rui', meta: 'Thu 12:30 · 1h' }, { id: 'b', label: 'Lunch with Rui', meta: 'Thu 13:00 · 1h' }] },
  { id: 'calm', eyebrow: 'CALM', title: 'Three nudges a day, not thirty', text: 'One before you need to move. The rest waits.', kind: 'activity', lines: [{ id: 'a', label: 'Leave for the gym', meta: '17:40', tone: 'good' }, { id: 'b', label: 'Investor call in 5 min', meta: '10:55', tone: 'accent' }, { id: 'c', label: 'Your morning brief', meta: '08:30', tone: 'neutral' }] },
  { id: 'zones', eyebrow: 'TIME ZONES', title: 'Nobody meets at midnight', text: 'Pick people. Halo finds the hour that is daytime for all of them.', kind: 'list', lines: [{ id: 'a', label: 'Lisbon', meta: '09:00', tone: 'good' }, { id: 'b', label: 'Kuala Lumpur', meta: '17:00', tone: 'good' }, { id: 'c', label: 'Sydney', meta: '20:00', tone: 'warn' }] },
]

const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=160&h=160&q=75&crop=faces`
export const testimonials = [
  { id: 't1', quote: 'Four meetings moved out of my focus time this week and I didn’t write a single email about it.', name: 'Ama Boateng', role: 'Product designer', rating: 5, avatar: face('1573496358961-3c82861ab8f4') },
  { id: 't2', quote: 'The time-zone finder ended a three-week Slack thread in one click.', name: 'Rui Tavares', role: 'Engineering manager', rating: 5, avatar: face('1500648767791-00dcc994a43e') },
  { id: 't3', quote: 'Opened it on a train with no signal. Everything was there.', name: 'Jo Adeyemi', role: 'Consultant', rating: 5, avatar: face('1595211877493-41a4e5f236b3') },
]

export const faqs = [
  { id: 'q1', question: 'Is Halo 2.0 a free update?', answer: 'Yes, for everyone on Halo 1. Your calendars, colours and focus rules come with you.' },
  { id: 'q2', question: 'Which calendars does it work with?', answer: 'Google, Outlook, iCloud and any CalDAV server. Mix them; Halo shows one week.' },
  { id: 'q3', question: 'When does it launch?', answer: 'The countdown below is the honest answer. Leave your email and we write the minute it’s live.' },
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
