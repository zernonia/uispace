// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Pulse: a strength-training app. Replace the copy and the numbers.
import type { PhoneScreen } from '@uispace/core/blocks/hero-app'
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { Activity } from '@uispace/core/blocks/dashboard-activity'
import type { Platform } from '@uispace/core/blocks/cta-download'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const screens: PhoneScreen[] = [
  { id: 'today', title: 'Today · Push day', stat: '42 min', label: '5 exercises, 18 sets', hue: 15, bars: [60, 75, 70, 90, 85, 95, 80] },
  { id: 'progress', title: 'Bench press', stat: '82.5 kg', label: '+7.5 kg since August', hue: 350, bars: [50, 55, 58, 62, 66, 70, 76] },
  { id: 'recovery', title: 'Recovery', stat: '88%', label: 'Ready for legs', hue: 160, bars: [40, 60, 72, 80, 85, 88, 88] },
]

export const numbers = [
  { id: 'n1', value: 2.4, label: 'Million workouts logged', suffix: 'M', decimals: 1 },
  { id: 'n2', value: 31, label: 'Average strength gain in 12 weeks', suffix: '%' },
  { id: 'n3', value: 4.9, label: 'App Store rating', decimals: 1 },
]

export const coach: ScrollFeature[] = [
  { id: 'c1', title: 'A plan that adjusts every session', text: 'Hit every rep and the weight goes up. Miss two and Pulse eases off before you stall.', hue: 15, stat: '+2.5 kg', lines: [{ id: 'a', label: 'Squat, 5 × 5', meta: 'all reps', tone: 'good' }, { id: 'b', label: 'Next time', meta: '102.5 kg', tone: 'accent' }, { id: 'c', label: 'Bench, 5 × 5', meta: 'missed two', tone: 'warn' }] },
  { id: 'c2', title: 'Form checks with your camera', text: 'Prop your phone up; Pulse counts reps and tells you when your back rounds.', hue: 350, stat: '33 points', lines: [{ id: 'a', label: 'Reps counted', meta: '8 of 8', tone: 'good' }, { id: 'b', label: 'Back angle', meta: 'rounds at rep 6', tone: 'warn' }, { id: 'c', label: 'Depth', meta: 'good', tone: 'good' }] },
  { id: 'c3', title: 'Recovery you can see', text: 'Sleep, soreness and heart rate become one number, so you know when to push.', hue: 160, stat: '88%', lines: [{ id: 'a', label: 'Sleep', meta: '7 h 40' }, { id: 'b', label: 'Soreness', meta: 'low', tone: 'good' }, { id: 'c', label: 'Today', meta: 'push', tone: 'accent' }] },
]

export const feed: Activity[] = [
  { id: 'a1', who: 'Maya C.', action: 'set a PR on', target: 'deadlift · 140 kg', time: '1 min ago', kind: 'purchase' },
  { id: 'a2', who: 'Jonas W.', action: 'finished', target: 'Week 8 · Legs', time: '4 min ago', kind: 'deploy' },
  { id: 'a3', who: 'Priya N.', action: 'joined', target: 'the 12-week block', time: '9 min ago', kind: 'signup' },
  { id: 'a4', who: 'Kofi M.', action: 'cheered', target: 'Maya’s PR', time: '11 min ago', kind: 'comment' },
]
export const incoming: Omit<Activity, 'id' | 'time'>[] = [
  { who: 'Lena F.', action: 'set a PR on', target: 'squat · 100 kg', kind: 'purchase' },
  { who: 'Tom O.', action: 'joined', target: 'Pulse', kind: 'signup' },
  { who: 'Ines R.', action: 'finished', target: 'Week 3 · Pull', kind: 'deploy' },
  { who: 'Ade M.', action: 'cheered', target: 'Lena’s PR', kind: 'comment' },
]

export const plans = [
  { id: 'free', name: 'Free', monthly: 0, yearly: 0, blurb: 'Log workouts, your way.', features: ['Workout log', 'Exercise library', 'Progress charts'], cta: 'Start free' },
  { id: 'coach', name: 'Pulse Coach', monthly: 12, yearly: 96, blurb: 'A plan that adapts.', features: ['Adaptive programmes', 'Form checks', 'Recovery score', 'Apple Watch'], featured: true, cta: 'Try 14 days free' },
]

export const platforms: Platform[] = [
  { id: 'ios', label: 'iPhone', detail: 'With Apple Watch app' },
  { id: 'android', label: 'Android', detail: 'With Wear OS app' },
]

export const footer: FooterColumn[] = [
  { id: 'train', title: 'Train', links: ['Programmes', 'Exercise library', 'Form checks', 'Coach'] },
  { id: 'pulse', title: 'Pulse', links: ['Science', 'Stories', 'Careers', 'Press'] },
  { id: 'help', title: 'Help', links: ['Support', 'Privacy', 'Terms', 'Gift Pulse'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.196 18), oklch(0.8 0.196 18))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 18), oklch(0.2 0.05 18))",
  "--ui-ring": "light-dark(oklch(0.52 0.196 18 / 0.24), oklch(0.8 0.196 18 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.196 18 / 0.7), oklch(0.8 0.196 18 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "12px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.196 18), oklch(0.8 0.196 18)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 18), oklch(0.2 0.05 18)); --ui-ring: light-dark(oklch(0.52 0.196 18 / 0.24), oklch(0.8 0.196 18 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.196 18 / 0.7), oklch(0.8 0.196 18 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 12px"
