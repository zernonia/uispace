// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Warpline: a fast, private VPN. Replace the numbers, the plans and the answers.
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { CompareRow } from '@uispace/core/blocks/features-compare'
import type { Platform } from '@uispace/core/blocks/cta-download'

export const menus: MegaMenu[] = [
  { id: 'product', label: 'Product', items: [
    { id: 'vpn', title: 'Warpline VPN', text: 'WireGuard, in 94 countries', hue: 200 },
    { id: 'block', title: 'Tracker blocking', text: 'Ads and trackers gone, network-wide', hue: 160 },
    { id: 'teams', title: 'For teams', text: 'Private access without the office VPN', hue: 260 },
  ] },
  { id: 'trust', label: 'Trust', items: [
    { id: 'audit', title: 'Audits', text: 'No-logs, checked twice a year', hue: 40 },
    { id: 'open', title: 'Open source', text: 'Every app on GitHub', hue: 300 },
  ] },
]

export const versus: CompareRow[] = [
  { id: 'c1', label: 'Speed lost on a 1 Gbps line', us: '3%', them: '30–60%' },
  { id: 'c2', label: 'Independent no-logs audits', us: 'Twice a year', them: 'Rarely' },
  { id: 'c3', label: 'Servers on RAM only, nothing on disk', us: true, them: false },
  { id: 'c4', label: 'Open-source apps', us: true, them: false },
  { id: 'c5', label: 'Pay with cash or crypto', us: true, them: false },
]

export const cards = [
  { id: 'c1', label: 'Median speed kept', value: 97, suffix: '%', delta: 2.1, trend: [88, 90, 91, 93, 94, 95, 96, 97] },
  { id: 'c2', label: 'Countries', value: 94, delta: 6.8, trend: [70, 72, 76, 80, 84, 88, 91, 94] },
  { id: 'c3', label: 'Logs kept', value: 0, delta: 0, trend: [0, 0, 0, 0, 0, 0, 0, 0] },
]

export const plans = [
  { id: 'free', name: 'Free', monthly: 0, yearly: 0, blurb: 'Three countries, no ads.', features: ['3 countries', '1 device', 'Tracker blocking'], cta: 'Get Warpline' },
  { id: 'plus', name: 'Plus', monthly: 8, yearly: 48, blurb: 'Every country, every device.', features: ['94 countries', '10 devices', 'Streaming servers', 'Multi-hop'], cta: 'Go Plus', featured: true },
  { id: 'teams', name: 'Teams', monthly: 9, yearly: 84, blurb: 'Per person, with an admin panel.', features: ['Everything in Plus', 'SSO', 'Private gateways', 'Audit log'], cta: 'Start a trial' },
]

export const faqs = [
  { id: 'q1', question: 'Do you keep logs?', answer: 'No. Servers run from RAM with nothing on disk, and two audits a year check that it stays true.' },
  { id: 'q2', question: 'Will it slow my connection?', answer: 'Barely. WireGuard and our own network keep 97% of your speed on average.' },
  { id: 'q3', question: 'Can I watch my home streaming abroad?', answer: 'Plus includes streaming servers in 30 countries.' },
  { id: 'q4', question: 'How do I pay anonymously?', answer: 'Post cash in an envelope with your account number, or pay in Monero.' },
]

export const platforms: Platform[] = [
  { id: 'mac', label: 'macOS', detail: 'Apple silicon · 31 MB' },
  { id: 'win', label: 'Windows', detail: 'Windows 10 and 11' },
  { id: 'linux', label: 'Linux', detail: '.deb, .rpm and CLI' },
  { id: 'android', label: 'Android', detail: 'Play and F-Droid' },
]

export const footer = [
  { id: 'product', title: 'Product', links: ['VPN', 'Tracker blocking', 'Teams', 'Download'] },
  { id: 'trust', title: 'Trust', links: ['Audits', 'Transparency report', 'Open source', 'Security'] },
  { id: 'company', title: 'Company', links: ['About', 'Blog', 'Careers', 'Support'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 200), oklch(0.8 0.187 200))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 200), oklch(0.2 0.05 200))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 200 / 0.24), oklch(0.8 0.187 200 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 200 / 0.7), oklch(0.8 0.187 200 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "12px",
  "--ui-font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 200), oklch(0.8 0.187 200)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 200), oklch(0.2 0.05 200)); --ui-ring: light-dark(oklch(0.52 0.187 200 / 0.24), oklch(0.8 0.187 200 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 200 / 0.7), oklch(0.8 0.187 200 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 12px; --ui-font-sans: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
