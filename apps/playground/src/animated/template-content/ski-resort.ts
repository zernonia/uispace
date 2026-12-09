// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Whitepeak: a family-run ski resort. Replace the slopes, the passes and the reviews.
import type { MegaMenu } from '@uiverse/core/blocks/navbar-mega'
import type { EventItem } from '@uiverse/core/blocks/events-list'
import type { Review } from '@uiverse/core/blocks/reviews-summary'
import type { ContactWay } from '@uiverse/core/blocks/contact-split'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'

export const menus: MegaMenu[] = [
  { id: 'ski', label: 'Ski', items: [
    { id: 'slopes', title: 'Slopes', text: '64 km, from nursery to black', hue: 215 },
    { id: 'school', title: 'Ski school', text: 'Ages three and up, small groups', hue: 190 },
    { id: 'off', title: 'Off-piste', text: 'Guided days in the back bowls', hue: 260 },
  ] },
  { id: 'stay', label: 'Stay', items: [
    { id: 'lodge', title: 'The lodge', text: 'Ski-in, ski-out, fondue at eight', hue: 30 },
    { id: 'chalets', title: 'Chalets', text: 'For families and groups', hue: 140 },
  ] },
]

export const slopes = [
  { id: 's1', eyebrow: 'The mountain', title: 'Sixty-four kilometres, never crowded', text: 'We cap lift passes each day, so the queue is short and the snow stays good till lunch.', points: ['Max 2,400 skiers a day', 'Snow-sure to April'], bars: [30, 44, 62, 80, 92, 86, 70] },
  { id: 's2', eyebrow: 'The school', title: 'Most kids ski the blue by Friday', text: 'Groups of six, the same instructor all week, and hot chocolate at every lesson.', points: ['From age three', 'Video for parents'], bars: [10, 24, 40, 58, 72, 86, 98] },
]

export const lessons: EventItem[] = [
  { id: 'l1', title: 'Snow Cubs, ages 3–5', date: '2027-01-11', time: '09:30', place: 'Nursery slope', seats: 3, hue: 190 },
  { id: 'l2', title: 'Adult first-timers week', date: '2027-01-18', time: '10:00', place: 'Meeting point A', seats: 5, hue: 215 },
  { id: 'l3', title: 'Guided off-piste day', date: '2027-02-02', time: '08:30', place: 'Top station', seats: 2, hue: 260 },
]

export const tiers = ['Day', 'Week', 'Season']

export const compare = [
  { feature: 'Every lift', values: ['✓', '✓', '✓'] },
  { feature: 'Night skiing Fridays', values: ['—', '✓', '✓'] },
  { feature: 'Ski school discount', values: ['—', '10%', '25%'] },
  { feature: 'Free days at partner resorts', values: ['—', '—', '6'] },
  { feature: 'Adult price', values: ['€58', '€290', '€690'] },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'The Laine family', rating: 5, title: 'Our kids cried when we left', text: 'Same instructor all week; by Friday they were racing us down the blue.', date: 'Mar 2', helpful: 26, verified: true },
  { id: 'r2', author: 'Theo B.', rating: 5, title: 'No queues, honestly', text: 'Capped passes are genius. Fresh corduroy at eleven.', date: 'Feb 18', helpful: 19, verified: true },
  { id: 'r3', author: 'Marisa G.', rating: 4, title: 'Lovely lodge, small town', text: 'Not a party resort, which suited us perfectly.', date: 'Feb 3', helpful: 7 },
]

export const ways: ContactWay[] = [
  { id: 'book', label: 'Bookings', value: 'hello@whitepeak.ski' },
  { id: 'phone', label: 'Phone', value: '+43 5412 96 300' },
  { id: 'snow', label: 'Snow line', value: 'Daily report at 7am' },
]

export const footer: FooterColumn[] = [
  { id: 'ski', title: 'Ski', links: ['Slopes', 'Lift passes', 'Ski school', 'Hire'] },
  { id: 'stay', title: 'Stay', links: ['Lodge', 'Chalets', 'Restaurants', 'Spa'] },
  { id: 'plan', title: 'Plan', links: ['Snow report', 'Getting here', 'Summer', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.128 220), oklch(0.8 0.128 220))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 220), oklch(0.2 0.05 220))",
  "--ui-ring": "light-dark(oklch(0.52 0.128 220 / 0.24), oklch(0.8 0.128 220 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.128 220 / 0.7), oklch(0.8 0.128 220 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "18px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.128 220), oklch(0.8 0.128 220)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 220), oklch(0.2 0.05 220)); --ui-ring: light-dark(oklch(0.52 0.128 220 / 0.24), oklch(0.8 0.128 220 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.128 220 / 0.7), oklch(0.8 0.128 220 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 18px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
