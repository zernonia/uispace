// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Relay: one API for every messaging channel. Replace the brand, the copy and the numbers.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { RequestSample, RequestCase } from '@uispace/core/blocks/hero-request'
import type { ListFeature } from '@uispace/core/blocks/features-list'
import type { StatusComponent, Incident, DayState } from '@uispace/core/blocks/status-page'

export const menus: MegaMenu[] = [
  { id: 'products', label: 'Products', items: [
    { id: 'sms', title: 'SMS', text: '190 countries, one endpoint', hue: 200 },
    { id: 'whatsapp', title: 'WhatsApp', text: 'Templates approved in hours', hue: 140 },
    { id: 'email', title: 'Email', text: 'Inbox, not spam', hue: 40 },
    { id: 'push', title: 'Push', text: 'iOS, Android and web', hue: 300 },
  ] },
  { id: 'developers', label: 'Developers', items: [
    { id: 'docs', title: 'Docs', text: 'Quickstarts in nine languages', hue: 240 },
    { id: 'sdks', title: 'SDKs', text: 'Typed, tested, tiny', hue: 170 },
    { id: 'changelog', title: 'Changelog', text: 'Weekly, honest', hue: 20 },
  ] },
]

export const samples: RequestSample[] = [
  { id: 'node', label: 'Node', code: "await relay.messages.send({\n  to: '{{to}}',\n  via: ['whatsapp', 'sms', 'email'],\n  text: 'Your order is ready.',\n})" },
  { id: 'python', label: 'Python', code: "relay.messages.send(\n    to='{{to}}',\n    via=['whatsapp', 'sms', 'email'],\n    text='Your order is ready.',\n)" },
  { id: 'curl', label: 'cURL', code: "curl https://api.relay.dev/messages \\\n  -H 'Authorization: Bearer $KEY' \\\n  -d to='{{to}}' \\\n  -d via='whatsapp,sms,email' \\\n  -d text='Your order is ready.'" },
]
export const cases: RequestCase[] = [
  { id: 'sms', label: 'No WhatsApp', to: '+351 912 555 014', app: 'Messages', result: 'Delivered by SMS in 1.2 s', steps: [{ id: 'a', label: 'Accepted', text: 'Queued once, safe to retry', state: 'ok', time: '38 ms' }, { id: 'b', label: 'WhatsApp', text: 'No account on this number', state: 'skip', time: '210 ms' }, { id: 'c', label: 'SMS', text: 'Delivered in Portugal', state: 'ok', time: '1.2 s' }] },
  { id: 'whatsapp', label: 'On WhatsApp', to: '+55 11 95555 0147', app: 'WhatsApp', result: 'Delivered on WhatsApp in 0.6 s', steps: [{ id: 'a', label: 'Accepted', text: 'Queued once, safe to retry', state: 'ok', time: '41 ms' }, { id: 'b', label: 'WhatsApp', text: 'Delivered in Brazil', state: 'ok', time: '0.6 s' }, { id: 'c', label: 'SMS', text: 'Not needed, not charged', state: 'skip' }] },
  { id: 'email', label: 'Phone is off', to: '+49 151 5555 0162', app: 'Mail', result: 'Delivered by email in 31 s', steps: [{ id: 'a', label: 'Accepted', text: 'Queued once, safe to retry', state: 'ok', time: '36 ms' }, { id: 'b', label: 'WhatsApp, SMS', text: 'No answer in 30 s', state: 'skip', time: '30 s' }, { id: 'c', label: 'Email', text: 'Delivered to the inbox', state: 'ok', time: '31 s' }] },
]

export const results = [
  { id: 'm1', value: 99, suffix: '%', label: 'of codes arrive, up from 91%' },
  { id: 'm2', value: 38, label: 'countries on one contract' },
  { id: 'm3', value: 4, label: 'vendors replaced by one' },
]

export const reasons: ListFeature[] = [
  { id: 'r1', title: 'One request, any channel', text: 'POST /messages with a channel list. Relay tries WhatsApp, falls back to SMS, then email.', tag: 'Fallbacks' },
  { id: 'r2', title: 'Idempotent by default', text: 'Retry as often as you like; a message goes out once.' },
  { id: 'r3', title: 'Webhooks you can trust', text: 'Signed, ordered and replayable from the dashboard for 30 days.' },
  { id: 'r4', title: 'Prices on the page', text: 'Per message, per country, with no minimums and no sales call.', tag: 'Fair' },
]

export const integrations = [
  { id: 'segment', name: 'Segment', category: 'Data', text: 'Trigger messages from any event.', hue: 150 },
  { id: 'zendesk', name: 'Zendesk', category: 'Support', text: 'Reply to SMS from a ticket.', hue: 160 },
  { id: 'hubspot', name: 'HubSpot', category: 'CRM', text: 'Log every message on the contact.', hue: 20 },
  { id: 'vercel', name: 'Vercel', category: 'Developer', text: 'Env vars set up for you.', hue: 0 },
  { id: 'supabase', name: 'Supabase', category: 'Developer', text: 'Phone sign-in in ten lines.', hue: 140 },
  { id: 'slack', name: 'Slack', category: 'Messaging', text: 'Failed deliveries in a channel.', hue: 330 },
]

const run = (bad: number[] = [], down: number[] = []): DayState[] => Array.from({ length: 90 }, (_, i) => (down.includes(i) ? 'down' : bad.includes(i) ? 'degraded' : 'up'))
export const services: StatusComponent[] = [
  { id: 'api', name: 'Messages API', state: 'operational', days: run([31]), uptime: 99.99 },
  { id: 'sms', name: 'SMS delivery', state: 'operational', days: run([12]), uptime: 99.98 },
  { id: 'wa', name: 'WhatsApp delivery', state: 'operational', days: run([46]), uptime: 99.97 },
]
export const incidents: Incident[] = [
  { id: 'i1', title: 'WhatsApp delivery delays in Brazil', date: 'Dec 9, 2026', updates: [
    { id: 'u3', time: '11:52 UTC', state: 'resolved', text: 'Every queued message is delivered. Those with an SMS fallback were never late.' },
    { id: 'u2', time: '11:20 UTC', state: 'monitoring', text: 'Meta has fixed the upstream issue; queued messages are draining.' },
    { id: 'u1', time: '10:48 UTC', state: 'identified', text: 'An upstream issue is delaying some WhatsApp messages to +55 numbers. SMS fallback is working.' },
  ] },
]

export const volume = [
  { value: 1000, price: 0 }, { value: 10000, price: 49 }, { value: 100000, price: 390 }, { value: 500000, price: 1650 }, { value: 1000000, price: 2900 },
]
export const included = ['Every channel', 'Fallbacks and retries', 'Signed webhooks', '99.95% uptime, or credit back']

export const footer = [
  { id: 'products', title: 'Products', links: ['SMS', 'WhatsApp', 'Email', 'Push'] },
  { id: 'developers', title: 'Developers', links: ['Docs', 'API reference', 'Status', 'Changelog'] },
  { id: 'company', title: 'Company', links: ['About', 'Customers', 'Careers', 'Legal'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 260), oklch(0.8 0.170 260))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 260), oklch(0.2 0.05 260))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 260 / 0.24), oklch(0.8 0.170 260 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 260 / 0.7), oklch(0.8 0.170 260 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 260), oklch(0.8 0.170 260)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 260), oklch(0.2 0.05 260)); --ui-ring: light-dark(oklch(0.52 0.170 260 / 0.24), oklch(0.8 0.170 260 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 260 / 0.7), oklch(0.8 0.170 260 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
