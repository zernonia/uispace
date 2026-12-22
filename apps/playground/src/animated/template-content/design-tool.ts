// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Prismatic: a design tool for motion and 3D. Replace the features, the people and the prices.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { BentoTile } from '@uispace/core/blocks/features-bento'
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { Platform } from '@uispace/core/blocks/cta-download'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const menus: MegaMenu[] = [
  { id: 'product', label: 'Product', items: [
    { id: 'canvas', title: 'Canvas', text: 'Vectors, 3D and video on one board', hue: 300 },
    { id: 'motion', title: 'Motion', text: 'Springs and timelines, no keyframe hell', hue: 260 },
    { id: 'handoff', title: 'Handoff', text: 'Exports to CSS, Swift and Lottie', hue: 190 },
  ] },
  { id: 'resources', label: 'Resources', items: [
    { id: 'learn', title: 'Learn', text: 'Short lessons from people who ship', hue: 40 },
    { id: 'community', title: 'Community files', text: 'Thousands of remixable designs', hue: 150 },
  ] },
]

export const studios = ['Lumière', 'Northbound', 'Oddfellow', 'Paperplane', 'Halcyon', 'Stellar', 'Mosaic', 'Kinfolk', 'Blue Hour', 'Tangent']

export const tiles: BentoTile[] = [
  { id: 'b1', size: 'wide', stat: '120 fps', title: 'Motion on the canvas', text: 'Springs, physics and scroll-linked timelines, previewed live.' },
  { id: 'b2', stat: '3D', title: 'Real materials', text: 'Glass, metal and iridescence, lit in the browser.' },
  { id: 'b3', stat: '1 click', title: 'To code', text: 'CSS, SwiftUI and Lottie that engineers keep.' },
  { id: 'b4', size: 'wide', stat: '40', title: 'People on one file', text: 'Multiplayer that stays smooth on a 400-frame board.' },
]

export const story: ScrollFeature[] = [
  { id: 's1', title: 'Sketch the idea', text: 'Draw in vectors or drop in a 3D model. Everything lives on one canvas.', hue: 300, stat: 'Draw', lines: [{ id: 'a', label: 'Card outline', meta: 'vector' }, { id: 'b', label: 'Glass sphere', meta: '3D model', tone: 'accent' }, { id: 'c', label: 'Headline', meta: 'text' }] },
  { id: 's2', title: 'Make it move', text: 'Add springs instead of keyframes, and let physics do the timing.', hue: 260, stat: 'Animate', lines: [{ id: 'a', label: 'Card lifts', meta: 'spring, 0.4 s', tone: 'accent' }, { id: 'b', label: 'Sphere turns', meta: 'follows the pointer' }, { id: 'c', label: 'Headline', meta: 'settles last' }] },
  { id: 's3', title: 'Ship it', text: 'Send a link, or export code your engineers will not rewrite.', hue: 190, stat: 'Ship', lines: [{ id: 'a', label: 'Share link', meta: '6 people viewing', tone: 'good' }, { id: 'b', label: 'React', meta: 'copied', tone: 'good' }, { id: 'c', label: 'CSS', meta: 'copied', tone: 'good' }] },
]

export const voices = [
  { id: 't1', quote: 'We prototype every interaction in Prismatic now. Engineers copy the springs straight out.', name: 'Aiko Mori', role: 'Design lead, Paperplane' },
  { id: 't2', quote: 'The glass material alone saved our launch film.', name: 'Jonas Berg', role: 'Motion designer, Northbound' },
  { id: 't3', quote: 'Forty people in one file and it still runs at 120.', name: 'Clara Diaz', role: 'Design ops, Halcyon' },
  { id: 't4', quote: 'Finally a tool that treats motion as design.', name: 'Femi Ade', role: 'Founder, Oddfellow' },
]

export const plans = [
  { id: 'free', name: 'Starter', monthly: 0, yearly: 0, blurb: 'Three files, everything unlocked.', features: ['3 files', 'Motion and 3D', 'Share links'], cta: 'Start designing' },
  { id: 'pro', name: 'Pro', monthly: 18, yearly: 168, blurb: 'Unlimited files and exports.', features: ['Unlimited files', 'Code export', 'Version history', 'Fonts'], cta: 'Go Pro', featured: true },
  { id: 'team', name: 'Team', monthly: 32, yearly: 312, blurb: 'Per editor, viewers free.', features: ['Everything in Pro', 'Shared libraries', 'SSO', 'Branching'], cta: 'Start a trial' },
]

export const platforms: Platform[] = [
  { id: 'mac', label: 'macOS', detail: 'Apple silicon · 140 MB' },
  { id: 'win', label: 'Windows', detail: 'Windows 10 and 11' },
  { id: 'web', label: 'Browser', detail: 'Chrome, Safari, Firefox' },
]

export const footer: FooterColumn[] = [
  { id: 'product', title: 'Product', links: ['Canvas', 'Motion', '3D', 'Handoff'] },
  { id: 'learn', title: 'Learn', links: ['Lessons', 'Community', 'Changelog', 'Docs'] },
  { id: 'company', title: 'Company', links: ['About', 'Careers', 'Brand', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.179 300), oklch(0.8 0.179 300))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 300), oklch(0.2 0.05 300))",
  "--ui-ring": "light-dark(oklch(0.52 0.179 300 / 0.24), oklch(0.8 0.179 300 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.179 300 / 0.7), oklch(0.8 0.179 300 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "16px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.179 300), oklch(0.8 0.179 300)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 300), oklch(0.2 0.05 300)); --ui-ring: light-dark(oklch(0.52 0.179 300 / 0.24), oklch(0.8 0.179 300 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.179 300 / 0.7), oklch(0.8 0.179 300 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 16px"
