// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Bastion: runtime security for cloud apps. Replace the brand, the copy and the numbers.
import type { CompareRow } from '@uiverse/core/blocks/features-compare'
import type { BentoCard } from '@uiverse/core/blocks/bento-product'
import type { StatusComponent, Incident, DayState } from '@uiverse/core/blocks/status-page'

export const nav = [{ id: 'platform', label: 'Platform' }, { id: 'docs', label: 'Docs' }, { id: 'pricing', label: 'Pricing' }, { id: 'trust', label: 'Trust' }]
export const teams = ['Rentwise', 'Kiln', 'Quillstone', 'Arclight', 'Northwind', 'Oakwell', 'Sundial', 'Tidepool']

export const versus: CompareRow[] = [
  { id: 'v1', label: 'Agent install', us: '1 line', them: 'Weeks' },
  { id: 'v2', label: 'Blocks attacks at runtime', us: true, them: false },
  { id: 'v3', label: 'Alerts you can act on', us: true, them: false },
  { id: 'v4', label: 'SOC 2 evidence collected', us: true, them: true },
  { id: 'v5', label: 'Overhead per request', us: '< 1 ms', them: '5–20 ms' },
]

export const bento: BentoCard[] = [
  { id: 'b1', eyebrow: 'Detection', title: 'Threats blocked', text: 'Last 24 hours across your fleet.', kind: 'metric', value: 18420, caption: 'Blocked before they reached a handler' },
  { id: 'b2', eyebrow: 'Latency', title: 'Overhead', text: 'Per request, p99.', kind: 'bars', bars: [22, 18, 14, 12, 9, 8, 7], caption: '0.7 ms p99' },
  { id: 'b3', eyebrow: 'CLI', title: 'Install', text: 'One line, then deploy as usual.', kind: 'command', query: 'bastion protect --all', lines: [{ id: 'l1', label: 'Agent installed on 42 services', meta: '3.1s', tone: 'good' }, { id: 'l2', label: 'Policies loaded: OWASP + custom', meta: '12', tone: 'neutral' }] },
  { id: 'b4', eyebrow: 'Live', title: 'Activity', text: 'What Bastion did today.', kind: 'activity', lines: [{ id: 'a1', label: 'Blocked SQL injection on /search', meta: '2m', tone: 'bad' }, { id: 'a2', label: 'Rotated leaked key in CI', meta: '14m', tone: 'warn' }, { id: 'a3', label: 'Patched dependency in api', meta: '1h', tone: 'good' }] },
]

const run = (bad: number[] = [], down: number[] = []): DayState[] => Array.from({ length: 60 }, (_, i) => (down.includes(i) ? 'down' : bad.includes(i) ? 'degraded' : 'up'))
export const services: StatusComponent[] = [
  { id: 'agent', name: 'Agent and policies', state: 'operational', days: run([22]) },
  { id: 'console', name: 'Console', state: 'operational', days: run() },
  { id: 'alerts', name: 'Alert delivery', state: 'operational', days: run([47]) },
]
export const incidents: Incident[] = [
  { id: 'i1', title: 'Delayed Slack alerts', date: 'Nov 20, 2026', updates: [
    { id: 'u2', time: '14:32 UTC', state: 'resolved', text: 'Slack rate limits cleared; all queued alerts delivered within 6 minutes.' },
    { id: 'u1', time: '14:05 UTC', state: 'investigating', text: 'Alerts to Slack are arriving late. Email and PagerDuty are unaffected.' },
  ] },
]

export const plans = [
  { id: 'start', name: 'Start', monthly: 0, yearly: 0, blurb: 'Up to 5 services.', features: ['Runtime protection', 'OWASP policies', 'Email alerts'], cta: 'Protect free' },
  { id: 'scale', name: 'Scale', monthly: 499, yearly: 4790, blurb: 'Up to 100 services.', features: ['Everything in Start', 'Custom policies', 'Slack and PagerDuty', 'SOC 2 evidence'], featured: true, cta: 'Start a trial' },
  { id: 'fleet', name: 'Fleet', monthly: 1999, yearly: 19190, blurb: 'Unlimited services.', features: ['Everything in Scale', 'SSO and SCIM', 'Dedicated engineer', 'On-prem console'], cta: 'Talk to us' },
]

export const footer = [
  { id: 'platform', title: 'Platform', links: ['Runtime', 'Policies', 'Evidence', 'Integrations'] },
  { id: 'developers', title: 'Developers', links: ['Docs', 'CLI', 'Status', 'Changelog'] },
  { id: 'company', title: 'Company', links: ['About', 'Trust centre', 'Careers', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 145), oklch(0.8 0.187 145))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 145), oklch(0.2 0.05 145))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 145 / 0.24), oklch(0.8 0.187 145 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 145 / 0.7), oklch(0.8 0.187 145 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "6px",
  "--ui-font-sans": "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 145), oklch(0.8 0.187 145)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 145), oklch(0.2 0.05 145)); --ui-ring: light-dark(oklch(0.52 0.187 145 / 0.24), oklch(0.8 0.187 145 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 145 / 0.7), oklch(0.8 0.187 145 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 6px; --ui-font-sans: ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
