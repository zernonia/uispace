// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Hearth: hand-poured candles. Replace the candles, the story and the reviews.
import type { ShopItem } from '@uispace/core/blocks/product-grid'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'shop', label: 'Shop' }, { id: 'refills', label: 'Refills' }, { id: 'story', label: 'Our story' }]

export const candles: ShopItem[] = [
  { id: 'c1', name: 'Woodsmoke & fig', price: 32, category: 'Candles', hue: 30, badge: 'Bestseller', rating: 4.9, image: photo('1612293905607-b003de9e54fb', 640, 800) },
  { id: 'c2', name: 'Cedar & black tea', price: 32, category: 'Candles', hue: 60, rating: 4.8, image: photo('1640095889747-2090ee12fa7d', 640, 800) },
  { id: 'c3', name: 'Winter orange', price: 28, category: 'Candles', hue: 45, badge: 'Seasonal', rating: 4.9, image: photo('1561212856-44e9bae482aa', 640, 800) },
  { id: 'c4', name: 'Sea salt & rain', price: 28, category: 'Candles', hue: 200, rating: 4.7, image: photo('1757688525739-8d1e13daf44f', 640, 800) },
  { id: 'c5', name: 'Refill, any scent', price: 18, category: 'Refills', hue: 20, image: photo('1537948756265-406a522f1a45', 640, 800) },
  { id: 'c6', name: 'Brass snuffer', price: 24, category: 'Tools', hue: 70, image: photo('1537948756265-406a522f1a45', 640, 800) },
]

export const story = [
  { id: 's1', eyebrow: 'The wax', title: 'Rapeseed wax, grown forty miles away', text: 'A clean, slow burn from a farm in Herefordshire, poured by hand in small batches.', points: ['60-hour burn', 'No paraffin'], bars: [30, 42, 55, 68, 74, 82, 90] },
  { id: 's2', eyebrow: 'The jar', title: 'Keep the jar, refill the candle', text: 'Send the empty back in the paper sleeve; we clean it, refill it and post it home.', points: ['Refills from £18', 'Free returns post'], bars: [80, 72, 66, 60, 54, 50, 46] },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Polly M.', rating: 5, title: 'Smells like a cabin in the woods', text: 'Woodsmoke & fig is the only candle my partner has ever noticed.', date: 'Dec 6', helpful: 24, verified: true },
  { id: 'r2', author: 'Sam K.', rating: 5, title: 'The refill service is brilliant', text: 'Third refill now. Same jar, less waste, still lovely.', date: 'Nov 28', helpful: 17, verified: true },
  { id: 'r3', author: 'Dee O.', rating: 4, title: 'Burns for ages', text: 'Lasted most of November. Wish it came in a bigger size.', date: 'Nov 12', helpful: 5 },
]

export const footer: FooterColumn[] = [
  { id: 'shop', title: 'Shop', links: ['Candles', 'Refills', 'Gift sets', 'Tools'] },
  { id: 'care', title: 'Candle care', links: ['First burn', 'Trimming wicks', 'Sending refills', 'Delivery'] },
  { id: 'hearth', title: 'Hearth', links: ['Our story', 'Wholesale', 'Stockists', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.128 45), oklch(0.8 0.128 45))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 45), oklch(0.2 0.05 45))",
  "--ui-ring": "light-dark(oklch(0.52 0.128 45 / 0.24), oklch(0.8 0.128 45 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.128 45 / 0.7), oklch(0.8 0.128 45 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "12px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.128 45), oklch(0.8 0.128 45)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 45), oklch(0.2 0.05 45)); --ui-ring: light-dark(oklch(0.52 0.128 45 / 0.24), oklch(0.8 0.128 45 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.128 45 / 0.7), oklch(0.8 0.128 45 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 12px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
