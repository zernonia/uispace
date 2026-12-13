// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Keystroke: mechanical keyboards. Replace the boards, the prices and the reviews.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { ShopItem } from '@uispace/core/blocks/product-grid'
import type { CompareRow } from '@uispace/core/blocks/features-compare'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { CheckoutLine, Delivery } from '@uispace/core/blocks/checkout-summary'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const menus: MegaMenu[] = [
  { id: 'boards', label: 'Boards', items: [
    { id: 'k65', title: 'K65', text: 'Sixty-five percent, gasket mounted', hue: 190 },
    { id: 'k75', title: 'K75', text: 'A knob, a function row, no compromises', hue: 260 },
    { id: 'split', title: 'Split', text: 'Two halves, tented, for long days', hue: 150 },
  ] },
  { id: 'parts', label: 'Parts', items: [
    { id: 'switches', title: 'Switches', text: 'Linear, tactile and silent, sold in tens', hue: 40 },
    { id: 'caps', title: 'Keycaps', text: 'PBT, dye-sublimated, never shiny', hue: 330 },
  ] },
]

export const points = ['Hot-swap: change switches without solder', 'Aluminium case, gasket mounted', 'Wired, 2.4 GHz and Bluetooth']

export const boards: ShopItem[] = [
  { id: 'b1', name: 'K65 Midnight', price: 189, category: 'Boards', hue: 230, badge: 'New', rating: 4.9, image: photo('1589578228447-e1a4e481c6c8', 640, 800) },
  { id: 'b2', name: 'K75 Sand', price: 219, category: 'Boards', hue: 60, rating: 4.8, image: photo('1760708551859-6559dc9640b8', 640, 800) },
  { id: 'b3', name: 'Split Moss', price: 249, category: 'Boards', hue: 140, rating: 4.9, image: photo('1595044426077-d36d9236d54a', 640, 800) },
  { id: 'b4', name: 'Cream linears ×70', price: 39, category: 'Switches', hue: 50, rating: 4.7, image: photo('1625130694338-4110ba634e59', 640, 800) },
  { id: 'b5', name: 'Arctic keycap set', price: 79, category: 'Keycaps', hue: 200, badge: 'Restocked', image: photo('1601445638532-3c6f6c3aa1d6', 640, 800) },
  { id: 'b6', name: 'Coiled cable', price: 29, category: 'Cables', hue: 330, image: photo('1618384887929-16ec33fab9ef', 640, 800) },
]

export const versus: CompareRow[] = [
  { id: 'c1', label: 'Change switches without a soldering iron', us: true, them: false },
  { id: 'c2', label: 'Case', us: 'Milled aluminium', them: 'Plastic' },
  { id: 'c3', label: 'Keycaps', us: 'Thick PBT', them: 'Thin ABS' },
  { id: 'c4', label: 'Remap every key in the browser', us: true, them: false },
  { id: 'c5', label: 'Warranty', us: '3 years', them: '1 year' },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Dev P.', rating: 5, title: 'The sound is ridiculous', text: 'Deep, quiet thock. My video calls stopped complaining.', date: 'Dec 3', helpful: 41, verified: true },
  { id: 'r2', author: 'Anna W.', rating: 5, title: 'My wrists thank you', text: 'The split board fixed a year of aches in a fortnight.', date: 'Nov 25', helpful: 22, verified: true },
  { id: 'r3', author: 'Jun H.', rating: 4, title: 'Heavy in the best way', text: 'Does not move on the desk. Bluetooth pairing could be quicker.', date: 'Nov 14', helpful: 7 },
]

export const cart: CheckoutLine[] = [
  { id: 'l1', name: 'K65 Midnight', variant: 'Cream linears · ANSI', price: 189, qty: 1, hue: 230, image: photo('1589578228447-e1a4e481c6c8', 160, 160) },
  { id: 'l2', name: 'Coiled cable', variant: 'Aviator · Purple', price: 29, qty: 1, hue: 330, image: photo('1618384887929-16ec33fab9ef', 160, 160) },
]

export const shipping: Delivery[] = [
  { id: 'std', label: 'Standard', days: 'Mon, Dec 14', price: 0 },
  { id: 'exp', label: 'Express', days: 'Fri, Dec 11', price: 12 },
]

export const footer: FooterColumn[] = [
  { id: 'shop', title: 'Shop', links: ['Boards', 'Switches', 'Keycaps', 'Cables'] },
  { id: 'help', title: 'Help', links: ['Configurator', 'Swapping switches', 'Warranty', 'Returns'] },
  { id: 'us', title: 'Keystroke', links: ['Sound tests', 'Discord', 'About', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 190), oklch(0.8 0.170 190))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 190), oklch(0.2 0.05 190))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 190 / 0.24), oklch(0.8 0.170 190 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 190 / 0.7), oklch(0.8 0.170 190 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 190), oklch(0.8 0.170 190)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 190), oklch(0.2 0.05 190)); --ui-ring: light-dark(oklch(0.52 0.170 190 / 0.24), oklch(0.8 0.170 190 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 190 / 0.7), oklch(0.8 0.170 190 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
