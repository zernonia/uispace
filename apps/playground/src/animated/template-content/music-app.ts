// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Wavelength: a music app for focus and late nights. Replace the brand, the copy and the numbers.
import type { PhoneScreen } from '@uiverse/core/blocks/hero-app'
import type { ListFeature } from '@uiverse/core/blocks/features-list'
import type { Episode } from '@uiverse/core/blocks/podcast-episodes'
import type { Review } from '@uiverse/core/blocks/reviews-summary'
import type { Platform } from '@uiverse/core/blocks/cta-download'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const screens: PhoneScreen[] = [
  { id: 'now', title: 'Now playing · Deep focus', stat: '2:41:08', label: 'Focused this week', hue: 330, bars: [40, 70, 55, 90, 65, 80, 50] },
  { id: 'mixes', title: 'Your mixes', stat: '12', label: 'Made from your listening', hue: 280, bars: [80, 60, 75, 50, 85, 45, 70] },
  { id: 'sleep', title: 'Sleep', stat: '7h 12m', label: 'Faded out at 23:48', hue: 220, bars: [90, 70, 50, 35, 25, 15, 8] },
]

export const features: ListFeature[] = [
  { id: 'f1', title: 'Music that matches the task', text: 'Tell it you are writing, coding or winding down. The tempo and texture follow.', tag: 'Adaptive' },
  { id: 'f2', title: 'Never the same mix twice', text: 'Generated from stems recorded by real musicians, so it never loops and never gets old.' },
  { id: 'f3', title: 'Fades with your day', text: 'Brighter in the morning, warmer after sunset, silent when you fall asleep.' },
  { id: 'f4', title: 'Works offline', text: 'Download a week of music in 40 MB. Planes, trains and basements covered.', tag: 'New' },
]

export const sessions: Episode[] = [
  { id: 's1', number: 48, title: 'Rain on a tin roof, slow piano', text: 'A soft, unhurried session for the first hour of deep work. Recorded live with Ola Brandt.', minutes: 62, date: 'Today', hue: 330, image: photo('1459749411175-04bf5292ceea', 480, 480) },
  { id: 's2', number: 47, title: 'Night bus, lo-fi drums', text: '', minutes: 45, date: 'Mon', hue: 280, image: photo('1470229722913-7c0e2dbbafd3', 480, 480) },
  { id: 's3', number: 46, title: 'Cello and tape hiss', text: '', minutes: 51, date: 'Sat', hue: 210, image: photo('1514525253161-7a46d19cd819', 480, 480) },
  { id: 's4', number: 45, title: 'Synths for spreadsheets', text: '', minutes: 38, date: 'Thu', hue: 40, image: photo('1451187580459-43490279c0fa', 480, 480) },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Kai M.', rating: 5, title: 'Finally finished my thesis', text: 'Three hours a day with the writing mix. Nothing else kept me in the chair.', date: 'Dec 3', helpful: 41, verified: true },
  { id: 'r2', author: 'Noor A.', rating: 5, title: 'The sleep fade is magic', text: 'It notices when I stop moving and fades out. I have stopped waking up to silence.', date: 'Nov 29', helpful: 22, verified: true },
  { id: 'r3', author: 'Tom B.', rating: 4, title: 'Wish there were more genres', text: 'Love the focus mixes. I would pay extra for a jazz pack.', date: 'Nov 20', helpful: 9 },
  { id: 'r4', author: 'Ines R.', rating: 5, title: 'Better than playlists', text: 'Playlists end. This does not, and it never feels repetitive.', date: 'Nov 11', helpful: 15, verified: true },
]

export const platforms: Platform[] = [
  { id: 'ios', label: 'iPhone', detail: 'iOS 17 and later' },
  { id: 'android', label: 'Android', detail: 'Android 11 and later' },
  { id: 'mac', label: 'Mac', detail: 'Apple silicon and Intel' },
]

export const footer: FooterColumn[] = [
  { id: 'listen', title: 'Listen', links: ['Focus', 'Sleep', 'Move', 'Calm'] },
  { id: 'company', title: 'Company', links: ['Musicians', 'Science', 'Careers', 'Press'] },
  { id: 'help', title: 'Help', links: ['Support', 'Gift a year', 'Students', 'Privacy'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 345), oklch(0.8 0.187 345))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 345), oklch(0.2 0.05 345))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 345 / 0.24), oklch(0.8 0.187 345 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 345 / 0.7), oklch(0.8 0.187 345 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "18px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 345), oklch(0.8 0.187 345)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 345), oklch(0.2 0.05 345)); --ui-ring: light-dark(oklch(0.52 0.187 345 / 0.24), oklch(0.8 0.187 345 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 345 / 0.7), oklch(0.8 0.187 345 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 18px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
