// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Relay: one API for every messaging channel. Replace the brand, the copy and the numbers.
import type { MegaMenu } from '@uiverse/core/blocks/navbar-mega'
import type { ListFeature } from '@uiverse/core/blocks/features-list'
import type { StatusComponent, Incident, DayState } from '@uiverse/core/blocks/status-page'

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

export const examples = ['send an SMS from Python', 'retry failed WhatsApp messages', 'verify a phone number', 'webhook signature']
export const popular = ['Quickstart', 'Webhooks', 'Rate limits', 'Pricing']

export const reasons: ListFeature[] = [
  { id: 'r1', title: 'One request, any channel', text: 'POST /messages with a channel list. Relay tries WhatsApp, falls back to SMS, then email.', tag: 'Fallbacks' },
  { id: 'r2', title: 'Idempotent by default', text: 'Retry as often as you like; a message goes out once.' },
  { id: 'r3', title: 'Webhooks you can trust', text: 'Signed, ordered and replayable from the dashboard for 30 days.' },
  { id: 'r4', title: 'Prices on the page', text: 'Per message, per country, with no minimums and no sales call.', tag: 'Fair' },
]

export const integrations = [
  { id: 'segment', name: 'Segment', category: 'Data', text: 'Trigger messages from any event.', hue: 150 },
  { id: 'zendesk', name: 'Zendesk', category: 'Support', text: 'Reply to SMS from a ticket.', connected: true, hue: 160 },
  { id: 'hubspot', name: 'HubSpot', category: 'CRM', text: 'Log every message on the contact.', hue: 20 },
  { id: 'vercel', name: 'Vercel', category: 'Developer', text: 'Env vars set up for you.', hue: 0 },
  { id: 'supabase', name: 'Supabase', category: 'Developer', text: 'Phone sign-in in ten lines.', hue: 140 },
  { id: 'slack', name: 'Slack', category: 'Messaging', text: 'Failed deliveries in a channel.', hue: 330 },
]

const run = (bad: number[] = [], down: number[] = []): DayState[] => Array.from({ length: 60 }, (_, i) => (down.includes(i) ? 'down' : bad.includes(i) ? 'degraded' : 'up'))
export const services: StatusComponent[] = [
  { id: 'api', name: 'Messages API', state: 'operational', days: run([31]) },
  { id: 'sms', name: 'SMS delivery', state: 'operational', days: run([12, 13]) },
  { id: 'wa', name: 'WhatsApp delivery', state: 'degraded', days: run([59]) },
]
export const incidents: Incident[] = [
  { id: 'i1', title: 'WhatsApp delivery delays in Brazil', date: 'Dec 9, 2026', updates: [
    { id: 'u2', time: '11:20 UTC', state: 'monitoring', text: 'Meta has fixed the upstream issue; queued messages are draining.' },
    { id: 'u1', time: '10:48 UTC', state: 'identified', text: 'An upstream issue is delaying some WhatsApp messages to +55 numbers. SMS fallback is working.' },
  ] },
]

export const volume = [
  { value: 1000, price: 0 }, { value: 10000, price: 49 }, { value: 100000, price: 390 }, { value: 500000, price: 1650 }, { value: 1000000, price: 2900 },
]
export const included = ['Every channel', 'Fallbacks and retries', 'Signed webhooks', '99.99% uptime SLA']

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
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 260), oklch(0.8 0.170 260)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 260), oklch(0.2 0.05 260)); --ui-ring: light-dark(oklch(0.52 0.170 260 / 0.24), oklch(0.8 0.170 260 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 260 / 0.7), oklch(0.8 0.170 260 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
