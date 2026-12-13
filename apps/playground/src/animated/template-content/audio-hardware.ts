// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Ferro: a speaker company. Replace the product, the reviews and the answers.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { BentoTile } from '@uispace/core/blocks/features-bento'
import type { ProductShade, ProductInfo } from '@uispace/core/blocks/product-detail'
import type { Review } from '@uispace/core/blocks/reviews-summary'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const menus: MegaMenu[] = [
  { id: 'speakers', label: 'Speakers', items: [
    { id: 'one', title: 'Ferro One', text: 'The bookshelf speaker that fills a room', hue: 260 },
    { id: 'sub', title: 'Ferro Sub', text: 'Bass you feel in the floorboards', hue: 300 },
    { id: 'pair', title: 'Stereo pairs', text: 'Two Ones, matched at the factory', hue: 220 },
  ] },
  { id: 'listen', label: 'Listen', items: [
    { id: 'demo', title: 'Listening rooms', text: 'Book an hour in London, Berlin or Tokyo', hue: 40 },
    { id: 'notes', title: 'Engineering notes', text: 'How the magnetic driver works', hue: 180 },
  ] },
]

export const points = ['Magnetic fluid drivers, no rubber surrounds', 'Room tuning in eleven seconds', 'Repairable, with a ten-year warranty']

export const tiles: BentoTile[] = [
  { id: 'b1', size: 'wide', stat: '28 Hz', title: 'Deep, from a 20 cm cabinet', text: 'A ferrofluid-damped driver moves further without distorting.' },
  { id: 'b2', stat: '11 s', title: 'Tuned to your room', text: 'One sweep from your phone and it learns the walls.' },
  { id: 'b3', stat: '10 yr', title: 'Warranty', text: 'Every screw is standard; every part is sold.' },
  { id: 'b4', size: 'wide', stat: '0.3%', title: 'Distortion at full volume', text: 'Measured, published, and checked by an independent lab.' },
]

export const shades: ProductShade[] = [{ name: 'Graphite', hue: 260 }, { name: 'Bone', hue: 60 }, { name: 'Oxide', hue: 25 }]

export const details: ProductInfo[] = [
  { id: 'sound', title: 'Sound', text: '28 Hz to 24 kHz, two 120 W channels, room tuning, aptX Lossless and AirPlay 2.' },
  { id: 'size', title: 'Size', text: '20 × 32 × 24 cm, 7.4 kg. Wall bracket and stands sold separately.' },
  { id: 'box', title: 'In the box', text: 'Speaker, braided power cable, magnetic grille and a printed tuning card.' },
]

export const reviews: Review[] = [
  { id: 'r1', author: 'Tom H.', rating: 5, title: 'Replaced my whole hi-fi', text: 'One pair, no amplifier, and the bass is tighter than my old floorstanders.', date: 'Dec 4', helpful: 31, verified: true },
  { id: 'r2', author: 'Yui S.', rating: 5, title: 'The room tuning is magic', text: 'My flat has awful acoustics. Eleven seconds later it did not.', date: 'Nov 22', helpful: 19, verified: true },
  { id: 'r3', author: 'Kofi A.', rating: 4, title: 'Gorgeous, heavy', text: 'Sounds incredible. Wall bracket should be in the box at this price.', date: 'Nov 9', helpful: 8 },
]

export const faqs = [
  { id: 'q1', question: 'What is a magnetic fluid driver?', answer: 'A drop of ferrofluid holds the voice coil in place instead of a rubber surround, so the cone moves further and stops cleanly.' },
  { id: 'q2', question: 'Do I need an amplifier?', answer: 'No. Each Ferro One has two 120 W amplifiers and takes Wi-Fi, Bluetooth, optical and analogue in.' },
  { id: 'q3', question: 'Can I repair it myself?', answer: 'Yes. Every part is sold, every screw is standard, and the repair guides are on our site.' },
  { id: 'q4', question: 'Can I try them first?', answer: 'Book an hour in a listening room, or keep them for 60 nights at home and send them back free.' },
]

export const footer = [
  { id: 'shop', title: 'Shop', links: ['Ferro One', 'Ferro Sub', 'Stereo pairs', 'Accessories'] },
  { id: 'help', title: 'Help', links: ['Set-up', 'Repairs', 'Warranty', 'Returns'] },
  { id: 'company', title: 'Company', links: ['Engineering notes', 'Listening rooms', 'Press', 'Careers'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.136 265), oklch(0.8 0.136 265))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 265), oklch(0.2 0.05 265))",
  "--ui-ring": "light-dark(oklch(0.52 0.136 265 / 0.24), oklch(0.8 0.136 265 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.136 265 / 0.7), oklch(0.8 0.136 265 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "8px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.136 265), oklch(0.8 0.136 265)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 265), oklch(0.2 0.05 265)); --ui-ring: light-dark(oklch(0.52 0.136 265 / 0.24), oklch(0.8 0.136 265 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.136 265 / 0.7), oklch(0.8 0.136 265 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 8px"
