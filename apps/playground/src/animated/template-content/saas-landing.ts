// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Tally: invoicing for small creative studios. Replace the brand, the copy and the numbers.
import type { AppScreen } from '@uispace/core/blocks/hero-product'
import type { ShowcaseItem } from '@uispace/core/blocks/features-showcase'
import type { BentoCard } from '@uispace/core/blocks/bento-product'

export const nav = [{ id: 'product', label: 'Product' }, { id: 'pricing', label: 'Pricing' }, { id: 'stories', label: 'Studio stories' }, { id: 'changelog', label: 'Changelog' }]

export const app: AppScreen = {
  name: 'Tally',
  url: 'app.tally.studio/invoices',
  nav: ['Overview', 'Invoices', 'Clients', 'Expenses', 'Reports', 'Settings'],
  active: 'Invoices',
  heading: 'Invoices',
  action: 'New invoice',
  stats: [{ label: 'Outstanding', value: '$18,240', delta: '6 invoices' }, { label: 'Paid this month', value: '$42,915', delta: '+18% on May' }, { label: 'Avg. days to pay', value: '9.4', delta: '3.1 faster' }],
  columns: ['Client', 'Invoice', 'Due', 'Amount'],
  rows: [
    { id: 'r1', cells: ['Hollow Oak Coffee', '#1042', 'Today', '$3,200'], status: 'Overdue', tone: 'bad' },
    { id: 'r2', cells: ['Marlow & Finch', '#1041', 'Jun 14', '$8,750'], status: 'Viewed', tone: 'accent' },
    { id: 'r3', cells: ['Northfield Rowing', '#1040', 'Jun 18', '$1,480'], status: 'Sent', tone: 'neutral' },
    { id: 'r4', cells: ['Juno Ceramics', '#1039', 'Jun 02', '$4,100'], status: 'Paid', tone: 'good' },
    { id: 'r5', cells: ['Kestrel Bikes', '#1038', 'May 29', '$960'], status: 'Paid', tone: 'good' },
  ],
}

export const studios = ['Marlow & Finch', 'Juno Ceramics', 'Hollow Oak', 'Kestrel', 'Northfield', 'Paper Moon', 'Atelier Rue', 'Grain & Gloss', 'Lowtide', 'Common Room']

export const showcase: ShowcaseItem[] = [
  { id: 'chase', title: 'Reminders that sound like you', text: 'A polite nudge on day three, a firmer one on day ten. You write them once.', screen: { ...app, url: 'app.tally.studio/reminders', heading: 'Reminder schedule', action: 'Edit tone', stats: undefined, columns: ['Step', 'When', 'Channel'], rows: [{ id: 'a', cells: ['Friendly nudge', 'Day 3', 'Email'], status: 'On', tone: 'good' }, { id: 'b', cells: ['Second nudge', 'Day 10', 'Email + SMS'], status: 'On', tone: 'good' }, { id: 'c', cells: ['Late fee notice', 'Day 30', 'Email'], status: 'Off', tone: 'neutral' }, { id: 'd', cells: ['Call me instead', 'Day 45', 'Task'], status: 'On', tone: 'good' }] } },
  { id: 'reconcile', title: 'Payments match themselves', text: 'Deposits land on the right invoice, even when a client pays two at once.', screen: { ...app, url: 'app.tally.studio/bank', active: 'Overview', heading: 'Bank feed', action: 'Connect bank', stats: undefined, columns: ['Deposit', 'Matched to', 'Date', 'Amount'], rows: [{ id: 'a', cells: ['JUNO CERAMICS LTD', '#1039', 'Jun 02', '$4,100'], status: 'Matched', tone: 'good' }, { id: 'b', cells: ['KESTREL BIKES', '#1038', 'May 29', '$960'], status: 'Matched', tone: 'good' }, { id: 'c', cells: ['M&F STUDIO', '#1035 + #1036', 'May 27', '$6,300'], status: 'Split', tone: 'accent' }, { id: 'd', cells: ['STRIPE PAYOUT', '3 invoices', 'May 24', '$2,215'], status: 'Review', tone: 'warn' }] } },
  { id: 'clients', title: 'Know who pays late before they do', text: 'Every client gets a pay score from their history, so you know when to ask for a deposit.', screen: { ...app, url: 'app.tally.studio/clients', active: 'Clients', heading: 'Clients', action: 'Add client', stats: undefined, columns: ['Client', 'Projects', 'Avg. days', 'Billed'], rows: [{ id: 'a', cells: ['Marlow & Finch', '7', '6', '$61,200'], status: 'A', tone: 'good' }, { id: 'b', cells: ['Juno Ceramics', '3', '11', '$12,900'], status: 'B', tone: 'accent' }, { id: 'c', cells: ['Hollow Oak Coffee', '4', '38', '$14,400'], status: 'D', tone: 'bad' }, { id: 'd', cells: ['Northfield Rowing', '2', '14', '$5,920'], status: 'B', tone: 'accent' }] } },
  { id: 'tax', title: 'A tax pot that fills itself', text: 'A share of each payment is set aside as it lands, so April is just another month.', screen: { ...app, url: 'app.tally.studio/reports/tax', active: 'Reports', heading: 'Set aside for tax', action: 'Export', stats: [{ label: 'In the pot', value: '$11,382' }, { label: 'Rate', value: '24%' }, { label: 'Due in', value: '41 days' }], columns: ['Payment', 'Date', 'Set aside'], rows: [{ id: 'a', cells: ['Juno Ceramics', 'Jun 02', '$984'] }, { id: 'b', cells: ['Kestrel Bikes', 'May 29', '$230'] }, { id: 'c', cells: ['Marlow & Finch', 'May 27', '$1,512'] }] } },
]

export const bento: BentoCard[] = [
  { id: 'paid', eyebrow: 'CASH FLOW', title: 'Paid 3.1 days sooner', text: 'The average studio’s invoices clear faster in their first month on Tally.', kind: 'metric', value: 42915, prefix: '$', caption: 'collected in June' },
  { id: 'cmd', eyebrow: 'KEYBOARD', title: 'Invoice from anywhere', text: 'Press ⌘K, type the client, hit return. The draft is already filled in.', kind: 'command', query: 'invoice marlow', lines: [{ id: 'a', label: 'Marlow & Finch', meta: 'Brand refresh · 32h' }, { id: 'b', label: 'Marlow Dental', meta: 'Website · fixed fee' }] },
  { id: 'bars', eyebrow: 'REPORTS', title: 'Months, not spreadsheets', text: 'Revenue by month and by client, with the slow payers flagged.', kind: 'bars', bars: [18, 22, 19, 27, 31, 26, 34, 38, 35, 43], caption: 'Revenue, last 10 months' },
  { id: 'feed', eyebrow: 'ACTIVITY', title: 'Every step, logged', text: 'Opened, viewed, paid. You know before you think to check.', kind: 'activity', lines: [{ id: 'a', label: 'Juno Ceramics', meta: 'paid #1039 · 2m', tone: 'good' }, { id: 'b', label: 'Marlow & Finch', meta: 'viewed #1041 · 1h', tone: 'accent' }, { id: 'c', label: 'Hollow Oak Coffee', meta: 'reminder sent · 3h', tone: 'warn' }] },
]

export const reviews = [
  { id: 'v1', quote: 'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel, which is the actual job.', name: 'Nadia Okafor', role: 'Founder, Juno Ceramics', rating: 5 },
  { id: 'v2', quote: 'The reminder emails are so polite our clients thank us for them. They also pay, which is the point.', name: 'Callum Marlow', role: 'Partner, Marlow & Finch', rating: 5 },
  { id: 'v3', quote: 'Moved from a spreadsheet and two apps. Our accountant asked what changed, because the books were finally boring.', name: 'Sun-hee Park', role: 'Studio manager, Paper Moon', rating: 5 },
  { id: 'v4', quote: 'The tax pot alone is worth it. April used to be a crisis; this year it was a Tuesday.', name: 'Teo Alvarez', role: 'Illustrator', rating: 5 },
  { id: 'v5', quote: 'Bank matching handled a client paying four invoices in one transfer. I didn’t touch it.', name: 'Ines Duarte', role: 'Ops, Atelier Rue', rating: 4 },
  { id: 'v6', quote: 'Setup took one coffee. Importing three years of clients took a second one.', name: 'Owen Price', role: 'Director, Lowtide', rating: 5 },
]

export const plans = [
  { id: 'solo', name: 'Solo', monthly: 0, yearly: 0, blurb: 'For one person and a few clients.', features: ['5 invoices a month', 'Reminders', 'Card and bank payments'], cta: 'Start free' },
  { id: 'studio', name: 'Studio', monthly: 24, yearly: 230, blurb: 'For small teams with steady work.', features: ['Unlimited invoices', 'Bank matching', 'Tax pot', 'Client pay scores'], featured: true, cta: 'Start a free month' },
  { id: 'agency', name: 'Agency', monthly: 79, yearly: 760, blurb: 'For studios with a finance person.', features: ['Everything in Studio', '10 seats', 'Approvals', 'Xero and QuickBooks sync'], cta: 'Talk to us' },
]

export const faqs = [
  { id: 'q1', question: 'Do my clients need an account?', answer: 'No. They get a link to a clean invoice page and can pay by card or bank transfer without signing up.' },
  { id: 'q2', question: 'What does Tally charge on payments?', answer: 'Nothing on bank transfers. Card payments pass through Stripe at their rate; we add nothing on top.' },
  { id: 'q3', question: 'Can I bring my old invoices?', answer: 'Yes. Import a CSV from any tool, or connect Xero or QuickBooks and we pull the history for you.' },
  { id: 'q4', question: 'What happens if I stop paying?', answer: 'Your account turns read-only. You can export everything at any time, forever, including PDFs of every invoice.' },
]

export const footer = [
  { id: 'product', title: 'Product', links: ['Invoices', 'Reminders', 'Bank matching', 'Tax pot', 'Pricing'] },
  { id: 'studios', title: 'Studios', links: ['Design', 'Photography', 'Architecture', 'Illustration'] },
  { id: 'company', title: 'Company', links: ['About', 'Changelog', 'Careers', 'Privacy'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 162), oklch(0.8 0.153 162))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 162), oklch(0.2 0.05 162))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 162 / 0.24), oklch(0.8 0.153 162 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 162 / 0.7), oklch(0.8 0.153 162 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "12px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 162), oklch(0.8 0.153 162)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 162), oklch(0.2 0.05 162)); --ui-ring: light-dark(oklch(0.52 0.153 162 / 0.24), oklch(0.8 0.153 162 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 162 / 0.7), oklch(0.8 0.153 162 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 12px"
