// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Still: a meditation app. Replace the brand, the copy and the numbers.
import type { ListFeature } from '@uiverse/core/blocks/features-list'
import type { Choice } from '@uiverse/core/blocks/onboarding-welcome'

export const nav = [{ id: 'practice', label: 'Practice' }, { id: 'science', label: 'Science' }, { id: 'pricing', label: 'Pricing' }]

export const practices: ListFeature[] = [
  { id: 'p1', title: 'Three minutes is enough', text: 'Short sessions you will actually do, timed to the breath rather than the clock.', tag: 'Daily' },
  { id: 'p2', title: 'A voice that does not perform', text: 'Recorded by teachers, not actors. Calm, plain and gone when you need silence.' },
  { id: 'p3', title: 'Breathing you can see', text: 'A sphere that grows and settles with each breath, so your eyes have somewhere to rest.' },
  { id: 'p4', title: 'No streaks, no guilt', text: 'Miss a week and Still welcomes you back like nothing happened, because nothing did.', tag: 'Kind' },
]

export const goals: Choice[] = [
  { id: 'sleep', label: 'Sleep better', emoji: '🌙' }, { id: 'focus', label: 'Focus', emoji: '🎯' }, { id: 'calm', label: 'Feel calmer', emoji: '🌿' }, { id: 'grief', label: 'Get through something', emoji: '🤍' },
]
export const moments: Choice[] = [
  { id: 'morning', label: 'Mornings' }, { id: 'commute', label: 'Commute' }, { id: 'lunch', label: 'Lunch break' }, { id: 'bed', label: 'Before bed' }, { id: 'anytime', label: 'Whenever it gets loud' },
]

export const reviews = [
  { id: 'v1', quote: 'The only meditation app that has never made me feel bad for not using it.', name: 'Noor Ahmed', role: 'Nurse, night shifts', rating: 5 },
  { id: 'v2', quote: 'Three minutes on the bus and I arrive a different person.', name: 'Tomás Rivera', role: 'Teacher', rating: 5 },
  { id: 'v3', quote: 'I watch the sphere breathe and mine follows. That is the whole trick and it works.', name: 'Aisha Bello', role: 'Founder', rating: 5 },
]

export const plans = [
  { id: 'free', name: 'Still', monthly: 0, yearly: 0, blurb: 'The daily three minutes.', features: ['Daily session', 'Breathing sphere', 'Sleep timer'], cta: 'Start free' },
  { id: 'plus', name: 'Still+', monthly: 6, yearly: 48, blurb: 'Everything, quietly.', features: ['400 sessions', 'Courses with teachers', 'Offline', 'Share with one person'], featured: true, cta: 'Try a month free' },
]

export const faqs = [
  { id: 'q1', question: 'I have never meditated. Is that a problem?', answer: 'It is the best place to start. The first week is three-minute sessions with nothing to get right.' },
  { id: 'q2', question: 'Is there a streak?', answer: 'No. We tested streaks and they made people quit. Still just remembers where you left off.' },
  { id: 'q3', question: 'Can I use it for sleep?', answer: 'Yes: sleep sessions fade out on their own, and the screen goes dark first.' },
]

export const footer = [
  { id: 'practice', title: 'Practice', links: ['Daily', 'Sleep', 'Courses', 'Teachers'] },
  { id: 'company', title: 'Still', links: ['About', 'Science', 'Careers', 'Contact'] },
  { id: 'help', title: 'Help', links: ['Support', 'Gift', 'Privacy', 'Terms'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.094 150), oklch(0.8 0.094 150))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 150), oklch(0.2 0.05 150))",
  "--ui-ring": "light-dark(oklch(0.52 0.094 150 / 0.24), oklch(0.8 0.094 150 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.094 150 / 0.7), oklch(0.8 0.094 150 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "22px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.094 150), oklch(0.8 0.094 150)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 150), oklch(0.2 0.05 150)); --ui-ring: light-dark(oklch(0.52 0.094 150 / 0.24), oklch(0.8 0.094 150 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.094 150 / 0.7), oklch(0.8 0.094 150 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 22px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
