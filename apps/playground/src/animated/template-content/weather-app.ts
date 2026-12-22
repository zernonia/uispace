// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Nimbus: a weather app that tells you what to wear. Replace the copy and the screens.
import type { PhoneScreen } from '@uispace/core/blocks/hero-app'
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { Platform } from '@uispace/core/blocks/cta-download'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const screens: PhoneScreen[] = [
  { id: 'now', title: 'Edinburgh · now', stat: '7°', label: 'Rain at 15:40 — take the umbrella', hue: 220, bars: [20, 35, 80, 95, 70, 40, 25] },
  { id: 'wear', title: 'What to wear', stat: 'Coat', label: 'Light layers after 3pm', hue: 180, bars: [60, 55, 50, 45, 50, 60, 70] },
  { id: 'week', title: 'This week', stat: '3 dry days', label: 'Best for a walk: Thursday', hue: 40, bars: [30, 80, 20, 15, 60, 70, 40] },
]

export const story: ScrollFeature[] = [
  { id: 'n1', title: 'Rain, to the minute', text: 'Radar from four agencies, blended, so Nimbus can say “rain at 15:40” and be right.', hue: 220, stat: '±4 min', lines: [{ id: 'a', label: '15:00', meta: 'dry', tone: 'good' }, { id: 'b', label: '15:40', meta: 'rain starts', tone: 'accent' }, { id: 'c', label: '16:25', meta: 'stops', tone: 'good' }] },
  { id: 'n2', title: 'What to wear, not just degrees', text: 'Wind, damp and sun feel different. Nimbus turns them into a coat, a jumper or neither.', hue: 180, stat: '1 glance', lines: [{ id: 'a', label: 'Out now', meta: '11°, feels 7°' }, { id: 'b', label: 'Wear', meta: 'the big coat', tone: 'accent' }, { id: 'c', label: 'Tonight', meta: 'add a scarf' }] },
  { id: 'n3', title: 'Plans that move with the weather', text: 'Tell it about the run or the picnic and it nudges you toward the dry hour.', hue: 40, stat: '+1 dry hour', lines: [{ id: 'a', label: 'Run, 17:00', meta: 'wet', tone: 'bad' }, { id: 'b', label: 'Move it to 18:10', meta: 'dry', tone: 'good' }, { id: 'c', label: 'Picnic, Saturday', meta: 'looks fine', tone: 'good' }] },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Callum B.', rating: 5, title: 'Has not let me get soaked once', text: 'The minute-by-minute rain is spooky accurate in Glasgow, which is saying something.', date: 'Dec 4', helpful: 37, verified: true },
  { id: 'r2', author: 'Yasmin T.', rating: 5, title: 'The “what to wear” is genius', text: 'My kids check it before school now. No more coat arguments.', date: 'Nov 26', helpful: 21, verified: true },
  { id: 'r3', author: 'Pete R.', rating: 4, title: 'Beautiful app', text: 'Would love an Apple Watch complication.', date: 'Nov 14', helpful: 8 },
]

export const platforms: Platform[] = [
  { id: 'ios', label: 'iPhone', detail: 'Free · iOS 17+' },
  { id: 'android', label: 'Android', detail: 'Free · Android 11+' },
]

export const footer: FooterColumn[] = [
  { id: 'app', title: 'App', links: ['Features', 'Nimbus+', 'Widgets', 'Watch'] },
  { id: 'company', title: 'Company', links: ['Our data', 'About', 'Careers', 'Press'] },
  { id: 'help', title: 'Help', links: ['Support', 'Privacy', 'Terms', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 225), oklch(0.8 0.153 225))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 225), oklch(0.2 0.05 225))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 225 / 0.24), oklch(0.8 0.153 225 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 225 / 0.7), oklch(0.8 0.153 225 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "20px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 225), oklch(0.8 0.153 225)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 225), oklch(0.2 0.05 225)); --ui-ring: light-dark(oklch(0.52 0.153 225 / 0.24), oklch(0.8 0.153 225 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 225 / 0.7), oklch(0.8 0.153 225 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 20px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
