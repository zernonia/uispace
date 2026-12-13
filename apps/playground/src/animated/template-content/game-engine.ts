// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Facet: a small, fast 3D engine for the web. Replace the features, the integrations and the showcase.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { ListFeature } from '@uispace/core/blocks/features-list'
import type { FeaturedPost } from '@uispace/core/blocks/blog-featured'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const menus: MegaMenu[] = [
  { id: 'engine', label: 'Engine', items: [
    { id: 'render', title: 'Renderer', text: 'WebGPU first, WebGL when it must', hue: 140 },
    { id: 'physics', title: 'Physics', text: 'Rapier, wired up and deterministic', hue: 180 },
    { id: 'editor', title: 'Editor', text: 'A scene editor that lives in your dev server', hue: 260 },
  ] },
  { id: 'learn', label: 'Learn', items: [
    { id: 'docs', title: 'Docs', text: 'Every API, with a live example', hue: 40 },
    { id: 'jam', title: 'Game jams', text: 'Monthly, themed, with prizes', hue: 330 },
  ] },
]

export const reasons: ListFeature[] = [
  { id: 'r1', title: '41 kB to a spinning cube', text: 'Import only what you use. Tree-shaking does the rest.', tag: 'Small' },
  { id: 'r2', title: 'WebGPU, with a fallback', text: 'Compute shaders and clustered lights where they exist, WebGL 2 where they do not.', tag: 'Fast' },
  { id: 'r3', title: 'An editor inside Vite', text: 'Press F in your running game to move things, then save straight to source.', tag: 'Editor' },
  { id: 'r4', title: 'Typed all the way down', text: 'Components, systems and assets are TypeScript, so refactors are boring.', tag: 'TypeScript' },
]

export const integrations = [
  { id: 'vite', name: 'Vite', category: 'Build', text: 'Hot-reload scenes and shaders.', hue: 270 },
  { id: 'rapier', name: 'Rapier', category: 'Physics', text: 'Deterministic rigid bodies.', hue: 180 },
  { id: 'blender', name: 'Blender', category: 'Assets', text: 'Export glTF, keep your materials.', hue: 30 },
  { id: 'steam', name: 'Steam', category: 'Ship', text: 'Wrap with Tauri and publish.', hue: 210 },
  { id: 'itch', name: 'itch.io', category: 'Ship', text: 'One command to upload.', hue: 0 },
  { id: 'yjs', name: 'Yjs', category: 'Multiplayer', text: 'Shared scenes in the editor.', hue: 140 },
]

export const showcase: FeaturedPost[] = [
  { id: 's1', title: 'Moss Garden, a browser game played by 2 million', excerpt: 'Two people, nine months, and a renderer that runs on school Chromebooks.', category: 'Showcase', date: 'Dec 3', minutes: 8, author: 'Facet team', hue: 140, image: photo('1604038706886-0befcbbb273c', 900, 560) },
  { id: 's2', title: 'Facet 2.0: compute shaders for everyone', excerpt: 'GPU particles, clustered lights and a 30% smaller core.', category: 'Release', date: 'Nov 19', minutes: 6, author: 'Iris Lam', hue: 260, image: photo('1672872476232-da16b45c9001', 900, 560) },
  { id: 's3', title: 'Jam #31 winners: “Tiny Planets”', excerpt: 'Seventy entries, one very small world each.', category: 'Jam', date: 'Nov 2', minutes: 4, author: 'Facet team', hue: 330, image: photo('1614730321146-b6fa6a46bcb4', 900, 560) },
]

export const plans = [
  { id: 'free', name: 'Open source', monthly: 0, yearly: 0, blurb: 'MIT, forever.', features: ['Engine and editor', 'Community Discord', 'Game jams'], cta: 'Get started' },
  { id: 'studio', name: 'Studio', monthly: 29, yearly: 288, blurb: 'Per seat, for teams who ship.', features: ['Cloud builds', 'Asset CDN', 'Profiler', 'Priority help'], cta: 'Start a trial', featured: true },
  { id: 'console', name: 'Console', monthly: 199, yearly: 1908, blurb: 'Ports and certification help.', features: ['Everything in Studio', 'Switch and Xbox ports', 'Certification support'], cta: 'Talk to us' },
]

export const footer = [
  { id: 'engine', title: 'Engine', links: ['Renderer', 'Physics', 'Editor', 'Roadmap'] },
  { id: 'learn', title: 'Learn', links: ['Docs', 'Examples', 'Game jams', 'Showcase'] },
  { id: 'community', title: 'Community', links: ['GitHub', 'Discord', 'Sponsors', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 145), oklch(0.8 0.170 145))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 145), oklch(0.2 0.05 145))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 145 / 0.24), oklch(0.8 0.170 145 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 145 / 0.7), oklch(0.8 0.170 145 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "8px",
  "--ui-font-sans": "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 145), oklch(0.8 0.170 145)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 145), oklch(0.2 0.05 145)); --ui-ring: light-dark(oklch(0.52 0.170 145 / 0.24), oklch(0.8 0.170 145 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 145 / 0.7), oklch(0.8 0.170 145 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 8px; --ui-font-sans: ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
