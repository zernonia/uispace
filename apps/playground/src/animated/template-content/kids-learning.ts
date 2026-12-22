// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Pebble: maths games for curious kids. Replace the copy and the plans.
import type { Choice } from '@uispace/core/blocks/onboarding-welcome'
import type { Resource } from '@uispace/core/blocks/resource-library'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'games', label: 'Games' }, { id: 'parents', label: 'For parents' }, { id: 'schools', label: 'For schools' }]

export const rounds = [[6, 3, 4, 8], [2, 5, 7, 5], [1, 9, 6, 2], [3, 4, 3, 8]]
export const cheers = ['{sum} makes {goal}. Nice!', '{sum}: a perfect {goal}!', 'You found it: {sum}.', 'Three numbers can make {goal} too!']

export const how = [
  { id: 'h1', title: 'Play for ten minutes', text: 'Short, silly games about numbers, shapes and patterns. No ads, no timers, no shouting.' },
  { id: 'h2', title: 'Pebble adjusts', text: 'Every answer teaches it what your child is ready for next, so it is never too easy or too hard.' },
  { id: 'h3', title: 'You see what they learned', text: 'A weekly note in plain words: “Lia can now add across tens.”' },
]

export const ages: Choice[] = [
  { id: 'a4', label: '4–5', emoji: '🐣' }, { id: 'a6', label: '6–7', emoji: '🦊' }, { id: 'a8', label: '8–9', emoji: '🐙' }, { id: 'a10', label: '10–11', emoji: '🦉' },
]
export const loves: Choice[] = [
  { id: 'animals', label: 'Animals' }, { id: 'space', label: 'Space' }, { id: 'building', label: 'Building things' }, { id: 'stories', label: 'Stories' }, { id: 'music', label: 'Music' },
]

export const library: Resource[] = [
  { id: 'l1', title: 'Number bonds with the octopus', text: 'Eight arms, ten fish. Who gets fed?', kind: 'Video', minutes: 4, image: photo('1771765767087-ce71e4a7916a', 640, 400) },
  { id: 'l2', title: 'Times tables without tears', text: 'A guide for parents, with games for the car.', kind: 'Guide', minutes: 6, image: photo('1503676260728-1c00da094a0b', 640, 400) },
  { id: 'l3', title: 'Printable pattern cards', text: 'Thirty cards for the kitchen table.', kind: 'Template', image: photo('1605627079912-97c3810a11a4', 640, 400) },
  { id: 'l4', title: 'Fractions with pizza', text: 'A live lesson, with real pizza at the end.', kind: 'Webinar', minutes: 30, image: photo('1513104890138-7c749659a591', 640, 400) },
  { id: 'l5', title: 'Shapes hunt around the house', text: 'How many hexagons can you find?', kind: 'Guide', minutes: 3, image: photo('1541692641319-981cc79ee10a', 640, 400) },
  { id: 'l6', title: 'Counting songs', text: 'Six songs that sneak in skip-counting.', kind: 'Video', minutes: 12, image: photo('1514119412350-e174d90d280e', 640, 400) },
]

export const parents = [
  { id: 'p1', quote: 'She asks to do maths now. I do not know who this child is.', name: 'Hannah L.', role: 'Mum of Lia, 7' },
  { id: 'p2', quote: 'Ten minutes after school, and his teacher noticed within a month.', name: 'Omar S.', role: 'Dad of Zaid, 8' },
  { id: 'p3', quote: 'No ads and no streaks. Finally an app I trust.', name: 'Mei W.', role: 'Mum of two' },
  { id: 'p4', quote: 'The weekly note is the best part. I know exactly what to praise.', name: 'Carlos R.', role: 'Dad of Sofia, 6' },
]

export const plans = [
  { id: 'free', name: 'Pebble', monthly: 0, yearly: 0, blurb: 'Five games, free forever.', features: ['Five games', 'One child', 'Weekly note'], cta: 'Start playing' },
  { id: 'family', name: 'Pebble Family', monthly: 7, yearly: 60, blurb: 'Every game, up to four kids.', features: ['120 games', 'Four children', 'Offline play', 'Printables'], featured: true, cta: 'Try a month free' },
]

export const footer: FooterColumn[] = [
  { id: 'play', title: 'Play', links: ['Games', 'Printables', 'Songs', 'Live lessons'] },
  { id: 'grownups', title: 'Grown-ups', links: ['For parents', 'For schools', 'Our approach', 'Safety'] },
  { id: 'pebble', title: 'Pebble', links: ['About', 'Careers', 'Privacy', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 265), oklch(0.8 0.170 265))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 265), oklch(0.2 0.05 265))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 265 / 0.24), oklch(0.8 0.170 265 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 265 / 0.7), oklch(0.8 0.170 265 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "24px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 265), oklch(0.8 0.170 265)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 265), oklch(0.2 0.05 265)); --ui-ring: light-dark(oklch(0.52 0.170 265 / 0.24), oklch(0.8 0.170 265 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 265 / 0.7), oklch(0.8 0.170 265 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 24px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
