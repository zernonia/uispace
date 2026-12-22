// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Meridian Freight: freight forwarding with live tracking. Replace the numbers, the story and the prices.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { CaseMetric } from '@uispace/core/blocks/case-study'

export const menus: MegaMenu[] = [
  { id: 'ship', label: 'Shipping', items: [
    { id: 'ocean', title: 'Ocean freight', text: 'Full and shared containers, 140 ports', hue: 220 },
    { id: 'air', title: 'Air freight', text: 'Next-flight-out from 60 airports', hue: 200 },
    { id: 'road', title: 'Road and rail', text: 'Across Europe and Central Asia', hue: 150 },
  ] },
  { id: 'platform', label: 'Platform', items: [
    { id: 'track', title: 'Live tracking', text: 'Every box, every hour, on one map', hue: 260 },
    { id: 'customs', title: 'Customs', text: 'Paperwork filed before the ship docks', hue: 40 },
  ] },
]

export const carriers = ['Maersk', 'CMA CGM', 'Hapag-Lloyd', 'ONE', 'Evergreen', 'Lufthansa Cargo', 'DB Cargo', 'MSC']

export const numbers = [
  { id: 'n1', value: 142, label: 'Ports covered', suffix: '' },
  { id: 'n2', value: 98.6, label: 'Arrived on the day we said', suffix: '%', decimals: 1 },
  { id: 'n3', value: 31000, label: 'Containers moved this year', suffix: '' },
  { id: 'n4', value: 4, label: 'Hours to a firm quote', suffix: ' h' },
]

export const steps: ScrollFeature[] = [
  { id: 's1', title: 'Quote in four hours', text: 'Tell us what, where and when. A real person replies with a firm price, not a range.', hue: 220, stat: '4 h', lines: [{ id: 'a', label: 'Asked, 09:12', meta: 'Ningbo to Rotterdam' }, { id: 'b', label: 'Priced, 12:50', meta: 'firm', tone: 'good' }, { id: 'c', label: 'Valid for', meta: '14 days' }] },
  { id: 's2', title: 'Book and forget the paperwork', text: 'Customs, insurance and certificates are filed before the cargo leaves the warehouse.', hue: 180, stat: '0 forms', lines: [{ id: 'a', label: 'Customs entry', meta: 'filed', tone: 'good' }, { id: 'b', label: 'Insurance', meta: 'covered', tone: 'good' }, { id: 'c', label: 'Certificate of origin', meta: 'filed', tone: 'good' }] },
  { id: 's3', title: 'Watch it cross the world', text: 'Live positions for every container, and a message the moment anything slips.', hue: 260, stat: 'Hourly', lines: [{ id: 'a', label: 'Left Ningbo', meta: '3 Dec', tone: 'good' }, { id: 'b', label: 'Suez, now', meta: 'on time', tone: 'accent' }, { id: 'c', label: 'Rotterdam', meta: '29 Dec' }] },
]

export const results: CaseMetric[] = [
  { id: 'm1', value: 41, suffix: '%', label: 'fewer late deliveries' },
  { id: 'm2', value: 3, suffix: ' days', label: 'saved on every Asia lane' },
  { id: 'm3', value: 260, prefix: '$', suffix: 'k', label: 'saved in the first year' },
]

export const volume = [
  { value: 10, price: 0 }, { value: 50, price: 290 }, { value: 200, price: 890 }, { value: 1000, price: 2900 },
]

export const included = ['Live tracking', 'Customs filing', 'Cargo insurance', 'A named account manager']

export const footer = [
  { id: 'ship', title: 'Shipping', links: ['Ocean', 'Air', 'Road and rail', 'Warehousing'] },
  { id: 'platform', title: 'Platform', links: ['Tracking', 'Customs', 'API', 'Status'] },
  { id: 'company', title: 'Company', links: ['About', 'Sustainability', 'Careers', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.145 220), oklch(0.8 0.145 220))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 220), oklch(0.2 0.05 220))",
  "--ui-ring": "light-dark(oklch(0.52 0.145 220 / 0.24), oklch(0.8 0.145 220 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.145 220 / 0.7), oklch(0.8 0.145 220 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "8px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.145 220), oklch(0.8 0.145 220)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 220), oklch(0.2 0.05 220)); --ui-ring: light-dark(oklch(0.52 0.145 220 / 0.24), oklch(0.8 0.145 220 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.145 220 / 0.7), oklch(0.8 0.145 220 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 8px"
