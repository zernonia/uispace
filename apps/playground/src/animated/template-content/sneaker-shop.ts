// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Stride: running shoes. Replace the brand, the products and the prices.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { ShopItem } from '@uispace/core/blocks/product-grid'
import type { ProductShade, ProductInfo } from '@uispace/core/blocks/product-detail'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { CheckoutLine, Delivery } from '@uispace/core/blocks/checkout-summary'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const menus: MegaMenu[] = [
  { id: 'run', label: 'Run', items: [
    { id: 'road', title: 'Road', text: 'Light and fast on tarmac', hue: 200 },
    { id: 'trail', title: 'Trail', text: 'Grip for mud and rock', hue: 140 },
    { id: 'race', title: 'Race', text: 'Carbon plates, no compromises', hue: 340 },
    { id: 'recovery', title: 'Recovery', text: 'For the day after', hue: 40 },
  ] },
  { id: 'gear', label: 'Gear', items: [
    { id: 'socks', title: 'Socks', text: 'Merino, no blisters', hue: 260 },
    { id: 'layers', title: 'Layers', text: 'Shells and base layers', hue: 180 },
  ] },
]

export const points = ['Free returns for 60 days, even worn', 'Carbon-neutral delivery', 'Recycled uppers on every shoe']

export const shoes: ShopItem[] = [
  { id: 'a', name: 'Stride Glide 4', price: 140, category: 'Road', hue: 200, badge: 'New', rating: 4.8, image: photo('1606107557195-0e29a4b5b4aa', 640, 800) },
  { id: 'b', name: 'Ridgeline', price: 155, category: 'Trail', hue: 140, rating: 4.7, image: photo('1491553895911-0055eca6402d', 640, 800) },
  { id: 'c', name: 'Apex Carbon', price: 240, category: 'Race', hue: 340, badge: 'Race day', rating: 4.9, image: photo('1542291026-7eec264c27ff', 640, 800) },
  { id: 'd', name: 'Drift Recovery', price: 110, category: 'Recovery', hue: 40, rating: 4.6, image: photo('1595950653106-6c9ebd614d3a', 640, 800) },
  { id: 'e', name: 'Stride Glide 4 Wide', price: 140, category: 'Road', hue: 230, rating: 4.7, image: photo('1600185365926-3a2ce3cdb9eb', 640, 800) },
  { id: 'f', name: 'Mudlark', price: 165, category: 'Trail', hue: 100, badge: '−15%', rating: 4.5, image: photo('1600185365483-26d7a4cc7519', 640, 800) },
]

export const shades: ProductShade[] = [{ name: 'Lagoon', hue: 200 }, { name: 'Ember', hue: 25 }, { name: 'Moss', hue: 140 }, { name: 'Dusk', hue: 300 }]
export const details: ProductInfo[] = [
  { id: 'fit', title: 'Fit', text: 'True to size with a roomy toe box. Wide fits in every colour.' },
  { id: 'returns', title: 'Free returns for 60 days', text: 'Run in them. If they are not right, send them back in the box they came in.' },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Leah P.', rating: 5, title: 'PB at my first half', text: 'Light, bouncy and no hot spots after 21 km.', date: 'Dec 1', helpful: 28, verified: true },
  { id: 'r2', author: 'Dev S.', rating: 4, title: 'Great shoe, runs a touch small', text: 'Went up half a size and they are perfect.', date: 'Nov 22', helpful: 19, verified: true },
  { id: 'r3', author: 'Marta G.', rating: 5, title: 'My fourth pair', text: 'I keep coming back. 600 km per pair and they still feel fresh.', date: 'Nov 9', helpful: 11 },
]

export const bag: CheckoutLine[] = [
  { id: 'l1', name: 'Stride Glide 4', variant: 'Lagoon · UK 8', price: 140, qty: 1, hue: 200, image: photo('1606107557195-0e29a4b5b4aa', 160, 160) },
  { id: 'l2', name: 'Merino run socks', variant: 'Pack of 3', price: 24, qty: 1, hue: 260, image: photo('1615486364462-ef6363adbc18', 160, 160) },
]
export const shipping: Delivery[] = [
  { id: 'std', label: 'Standard', days: 'Thu, Dec 17', price: 0 },
  { id: 'next', label: 'Next day', days: 'Tomorrow', price: 9 },
]

export const footer: FooterColumn[] = [
  { id: 'shop', title: 'Shop', links: ['Road', 'Trail', 'Race', 'Gift cards'] },
  { id: 'help', title: 'Help', links: ['Size guide', 'Returns', 'Delivery', 'Contact'] },
  { id: 'stride', title: 'Stride', links: ['Our materials', 'Run club', 'Careers', 'Press'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 205), oklch(0.8 0.170 205))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 205), oklch(0.2 0.05 205))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 205 / 0.24), oklch(0.8 0.170 205 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 205 / 0.7), oklch(0.8 0.170 205 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "14px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 205), oklch(0.8 0.170 205)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 205), oklch(0.2 0.05 205)); --ui-ring: light-dark(oklch(0.52 0.170 205 / 0.24), oklch(0.8 0.170 205 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 205 / 0.7), oklch(0.8 0.170 205 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 14px"
