// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Ledgerline: money infrastructure for marketplaces. Replace the brand, the copy and the numbers.
import type { BentoTile } from '@uispace/core/blocks/features-bento'
import type { CaseMetric } from '@uispace/core/blocks/case-study'

export const nav = [{ id: 'product', label: 'Product' }, { id: 'developers', label: 'Developers' }, { id: 'pricing', label: 'Pricing' }, { id: 'customers', label: 'Customers' }]

export const points = ['Payouts in 41 currencies', 'Ledger you can audit line by line', 'Live in a week, not a quarter']

export const clients = ['Stallholder', 'Rentwise', 'Cartwheel', 'Fieldhand', 'Bookly', 'Tidepool', 'Makers Row', 'Verdant']

export const cards = [
  { id: 'c1', label: 'Volume this month', value: 48.2, prefix: '$', suffix: 'M', decimals: 1, delta: 18.4, trend: [30, 34, 33, 41, 44, 49, 55, 62] },
  { id: 'c2', label: 'Payouts sent', value: 128440, delta: 9.2, trend: [50, 52, 55, 54, 60, 64, 66, 70] },
  { id: 'c3', label: 'Failed payouts', value: 0.08, suffix: '%', decimals: 2, delta: -42, better: 'down', trend: [60, 52, 44, 38, 30, 24, 18, 12] },
]

export const tiles: BentoTile[] = [
  { id: 't1', size: 'wide', stat: '41', title: 'Currencies', text: 'Pay sellers in theirs, settle in yours.' },
  { id: 't2', size: 'tall', stat: '2-line', title: 'Integration', text: 'Create an account, send a payout. The rest is optional.' },
  { id: 't3', title: 'Double-entry ledger', text: 'Every cent has two sides and a reason.' },
  { id: 't4', title: 'Instant KYC', text: 'Most sellers verified in under a minute.' },
]

export const results: CaseMetric[] = [
  { id: 'r1', value: 63, suffix: '%', label: 'fewer support tickets about payouts' },
  { id: 'r2', value: 4, suffix: ' days', label: 'from contract to first payout' },
  { id: 'r3', value: 12, suffix: 'M', prefix: '$', label: 'paid to sellers in the first month' },
]

export const volume = [
  { value: 10000, price: 0 }, { value: 100000, price: 149 }, { value: 500000, price: 499 }, { value: 1000000, price: 899 },
  { value: 5000000, price: 2900 }, { value: 10000000, price: 4900 },
]
export const included = ['Payouts in 41 currencies', 'Sandbox and live keys', 'Audit-ready exports', 'Support from engineers']

export const faqs = [
  { id: 'q1', question: 'Are you a bank?', answer: 'No. Funds are held with our partner banks in segregated accounts, and Ledgerline is a licensed payment institution in the EU and UK.' },
  { id: 'q2', question: 'How fast are payouts?', answer: 'Same day in most currencies, instant to cards and wallets where the rails allow it.' },
  { id: 'q3', question: 'Can we keep our own ledger?', answer: 'Yes. Ours mirrors yours through webhooks, and you can reconcile both line by line.' },
  { id: 'q4', question: 'What does it cost?', answer: 'A monthly fee by volume, shown above, and nothing per payout on local rails.' },
]

export const footer = [
  { id: 'product', title: 'Product', links: ['Payouts', 'Ledger', 'Onboarding', 'Reports'] },
  { id: 'developers', title: 'Developers', links: ['Docs', 'API reference', 'Status', 'Changelog'] },
  { id: 'company', title: 'Company', links: ['About', 'Careers', 'Licences', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 175), oklch(0.8 0.153 175))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 175), oklch(0.2 0.05 175))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 175 / 0.24), oklch(0.8 0.153 175 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 175 / 0.7), oklch(0.8 0.153 175 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 175), oklch(0.8 0.153 175)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 175), oklch(0.2 0.05 175)); --ui-ring: light-dark(oklch(0.52 0.153 175 / 0.24), oklch(0.8 0.153 175 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 175 / 0.7), oklch(0.8 0.153 175 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px"
