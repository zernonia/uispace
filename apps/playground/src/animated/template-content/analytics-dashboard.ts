// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Northstar: a product analytics dashboard. Replace the numbers with your own data.
import type { Kpi } from '@uispace/core/blocks/dashboard-kpis'
import type { RevenueRange } from '@uispace/core/blocks/dashboard-revenue'
import type { TrafficList } from '@uispace/core/blocks/dashboard-traffic'

export const menu = [
  { id: 'main', label: 'Northstar', items: [
    { id: 'overview', label: 'Overview', icon: '◎' },
    { id: 'revenue', label: 'Revenue', icon: '$' },
    { id: 'audience', label: 'Audience', icon: '◐', badge: 'new' },
    { id: 'funnels', label: 'Funnels', icon: '▽', children: [{ id: 'f-signup', label: 'Sign-up' }, { id: 'f-checkout', label: 'Checkout' }] },
  ] },
  { id: 'workspace', label: 'Workspace', items: [
    { id: 'alerts', label: 'Alerts', icon: '⚑', badge: '3' },
    { id: 'settings', label: 'Settings', icon: '⚙' },
  ] },
]

export const kpis: Kpi[] = [
  { id: 'mrr', label: 'Monthly recurring revenue', value: 84210, prefix: '$', delta: 9.6, trend: [61, 63, 64, 66, 70, 72, 75, 77, 81, 84] },
  { id: 'active', label: 'Weekly active teams', value: 3418, delta: 4.2, trend: [29, 30, 30, 31, 32, 31, 33, 33, 34, 34] },
  { id: 'churn', label: 'Logo churn', value: 1.8, suffix: '%', decimals: 1, delta: -0.4, better: 'down', trend: [2.6, 2.5, 2.4, 2.4, 2.2, 2.1, 2.0, 1.9, 1.9, 1.8] },
  { id: 'activation', label: 'Activation rate', value: 46, suffix: '%', delta: 3.1, trend: [38, 39, 41, 40, 42, 43, 44, 44, 45, 46] },
]

export const streams = [{ id: 'subscriptions', label: 'Subscriptions' }, { id: 'usage', label: 'Usage' }, { id: 'services', label: 'Services' }]
const rows = (labels: string[], k: number) => labels.map((label, i) => ({ label, values: { subscriptions: Math.round(k * (52 + i * 2.6 + Math.sin(i * 0.9) * 5)), usage: Math.round(k * (16 + i * 1.4 + Math.cos(i * 1.3) * 4)), services: Math.round(k * (7 + Math.sin(i * 2.1) * 2)) } }))
export const ranges: RevenueRange[] = [
  { id: '7d', label: '7D', total: 19880, delta: 3.4, rows: rows(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], 36), breakdown: [{ label: 'Subscriptions', value: 13920 }, { label: 'Usage', value: 4570 }, { label: 'Services', value: 1390 }] },
  { id: '30d', label: '30D', total: 84210, delta: 9.6, rows: rows(['1', '5', '10', '15', '20', '25', '30'], 150), breakdown: [{ label: 'Subscriptions', value: 58940 }, { label: 'Usage', value: 19370 }, { label: 'Services', value: 5900 }] },
  { id: '12m', label: '12M', total: 842600, delta: 64.0, rows: rows(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], 1100), breakdown: [{ label: 'Subscriptions', value: 589800 }, { label: 'Usage', value: 193800 }, { label: 'Services', value: 59000 }] },
]

export const devices = [{ id: 'desktop', label: 'Desktop' }, { id: 'mobile', label: 'Mobile' }]
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({ label, values: { desktop: Math.round(5200 + Math.sin(i * 0.8) * 900 - (i > 4 ? 2600 : 0)), mobile: Math.round(2400 + Math.cos(i * 0.6) * 500 + (i > 4 ? 900 : 0)) } }))

export const lists: TrafficList[] = [
  { id: 'pages', label: 'Pages', items: [{ label: '/dashboard', value: 21480 }, { label: '/reports/weekly', value: 9320 }, { label: '/pricing', value: 6110 }, { label: '/integrations/slack', value: 3870 }, { label: '/docs/api', value: 2950 }, { label: '/changelog', value: 1420 }] },
  { id: 'sources', label: 'Sources', items: [{ label: 'Direct', value: 18200 }, { label: 'Google', value: 12650 }, { label: 'LinkedIn', value: 4310 }, { label: 'G2', value: 2980 }, { label: 'Newsletter', value: 2140 }, { label: 'Product Hunt', value: 890 }] },
  { id: 'countries', label: 'Countries', items: [{ label: 'United States', value: 16900 }, { label: 'United Kingdom', value: 6200 }, { label: 'Germany', value: 5400 }, { label: 'Canada', value: 3100 }, { label: 'Singapore', value: 2300 }, { label: 'Brazil', value: 1900 }] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.162 250), oklch(0.8 0.162 250))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 250), oklch(0.2 0.05 250))",
  "--ui-ring": "light-dark(oklch(0.52 0.162 250 / 0.24), oklch(0.8 0.162 250 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.162 250 / 0.7), oklch(0.8 0.162 250 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.162 250), oklch(0.8 0.162 250)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 250), oklch(0.2 0.05 250)); --ui-ring: light-dark(oklch(0.52 0.162 250 / 0.24), oklch(0.8 0.162 250 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.162 250 / 0.7), oklch(0.8 0.162 250 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px"
