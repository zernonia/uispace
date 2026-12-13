// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Fold: paper, kits and lessons for origami. Replace the kits, the tutorials and the prices.
import type { ShopItem } from '@uispace/core/blocks/product-grid'
import type { Resource } from '@uispace/core/blocks/resource-library'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'shop', label: 'Shop' }, { id: 'learn', label: 'Learn' }, { id: 'classes', label: 'Classes' }]

export const kits: ShopItem[] = [
  { id: 'k1', name: 'A thousand cranes kit', price: 34, category: 'Kits', hue: 0, badge: 'Bestseller', rating: 4.9, image: photo('1776042448583-2304f9c7c490', 640, 800) },
  { id: 'k2', name: 'Washi, 100 sheets', price: 18, category: 'Paper', hue: 30, rating: 4.8, image: photo('1785603408138-8fa8db4bf7c6', 640, 800) },
  { id: 'k3', name: 'Kami, rainbow pack', price: 9, category: 'Paper', hue: 280, rating: 4.7, image: photo('1563261438-73168c06ae56', 640, 800) },
  { id: 'k4', name: 'Modular stars kit', price: 22, category: 'Kits', hue: 200, badge: 'New', rating: 4.9, image: photo('1558244402-286dd748c593', 640, 800) },
  { id: 'k5', name: 'Bone folder', price: 12, category: 'Tools', hue: 60, image: photo('1762553395027-7844da7dcdad', 640, 800) },
  { id: 'k6', name: 'Gift box, three kits', price: 58, category: 'Gifts', hue: 340, image: photo('1563260797-cb5cd70254c8', 640, 800) },
]

export const how = [
  { id: 'h1', title: 'Pick a kit', text: 'Every kit has paper cut to size, a printed diagram and a QR code to a video.' },
  { id: 'h2', title: 'Fold along', text: 'Slow videos, filmed from above, with every crease in close-up.' },
  { id: 'h3', title: 'Share it', text: 'Post your fold in the gallery; teachers reply with tips.' },
]

export const tutorials: Resource[] = [
  { id: 't1', title: 'The traditional crane, slowly', text: 'Twelve minutes, one perfect crane.', kind: 'Video', minutes: 12, image: photo('1764189450619-3d6b5ffccb60', 640, 400) },
  { id: 't2', title: 'Valley, mountain, squash: the basics', text: 'Every fold you will ever need, named.', kind: 'Guide', minutes: 6, image: photo('1708878641346-c33c649a923f', 640, 400) },
  { id: 't3', title: 'Printable diagrams, beginner pack', text: 'Ten models, one page each.', kind: 'Template', minutes: 2, image: photo('1563260797-cb5cd70254c8', 640, 400) },
  { id: 't4', title: 'Folding with kids under seven', text: 'Big paper, short steps, lots of praise.', kind: 'Guide', minutes: 5, image: photo('1563261438-73168c06ae56', 640, 400) },
  { id: 't5', title: 'Modular star, from eight units', text: 'Satisfying, and no glue at all.', kind: 'Video', minutes: 24, image: photo('1558244402-286dd748c593', 640, 400) },
  { id: 't6', title: 'Choosing paper for wet folding', text: 'Why some paper curves like clay.', kind: 'Guide', minutes: 8, image: photo('1785603408138-8fa8db4bf7c6', 640, 400) },
]

export const voices = [
  { id: 'v1', quote: 'Folded my first crane with my daughter. Now there are cranes everywhere.', name: 'Joanna P.', role: 'Customer' },
  { id: 'v2', quote: 'The videos are calm and slow. Nobody rushes you.', name: 'Hiro T.', role: 'Customer' },
  { id: 'v3', quote: 'Best washi I have found outside Japan.', name: 'Marie L.', role: 'Paper nerd' },
  { id: 'v4', quote: 'My weekly wind-down. Better than any app.', name: 'Dan C.', role: 'Subscriber' },
]

export const footer: FooterColumn[] = [
  { id: 'shop', title: 'Shop', links: ['Kits', 'Paper', 'Tools', 'Gifts'] },
  { id: 'learn', title: 'Learn', links: ['Tutorials', 'Diagrams', 'Classes', 'Gallery'] },
  { id: 'us', title: 'Fold', links: ['About', 'Schools', 'Contact', 'Wholesale'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 10), oklch(0.8 0.153 10))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 10), oklch(0.2 0.05 10))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 10 / 0.24), oklch(0.8 0.153 10 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 10 / 0.7), oklch(0.8 0.153 10 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "4px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 10), oklch(0.8 0.153 10)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 10), oklch(0.2 0.05 10)); --ui-ring: light-dark(oklch(0.52 0.153 10 / 0.24), oklch(0.8 0.153 10 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 10 / 0.7), oklch(0.8 0.153 10 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 4px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
