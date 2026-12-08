// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Kiln: preview deployments for every pull request. Replace the brand, the copy and the numbers.
import type { BentoCard } from '@uiverse/core/blocks/bento-product'

export const nav = [{ id: 'docs', label: 'Docs' }, { id: 'pricing', label: 'Pricing' }, { id: 'changelog', label: 'Changelog' }, { id: 'github', label: 'GitHub' }]

export const teams = ['Ferrous', 'Quill', 'Overcast', 'Basalt', 'Tidepool', 'Lattice', 'Moth', 'Driftnet', 'Cinder', 'Halyard']

export const steps = [
  { id: 's1', title: 'npx kiln init', text: 'Detects your framework and writes a six-line kiln.toml. Vite, Next, Nuxt, Astro and SvelteKit out of the box.' },
  { id: 's2', title: 'Push a branch', text: 'Every pull request gets its own URL, its own database branch and its own seeded data in about 400ms.' },
  { id: 's3', title: 'Merge and forget', text: 'Previews tear themselves down when the PR closes. Nothing to clean up, nothing left running on your bill.' },
]

export const bento: BentoCard[] = [
  { id: 'boot', eyebrow: 'COLD START', title: '412ms to a live URL', text: 'Snapshots of your build cache boot faster than your CI finishes checking out.', kind: 'metric', value: 412, suffix: 'ms', caption: 'p50 preview boot' },
  { id: 'cmd', eyebrow: 'CLI', title: 'The whole dashboard, in your terminal', text: 'Logs, env vars and rollbacks without leaving the shell.', kind: 'command', query: 'kiln logs --pr 482', lines: [{ id: 'a', label: 'feat: checkout v2', meta: 'pr-482 · live' }, { id: 'b', label: 'fix: tax rounding', meta: 'pr-479 · live' }] },
  { id: 'bars', eyebrow: 'BUILDS', title: 'Faster every week', text: 'Remote cache hits climb as your team pushes. Week ten: 91% of builds reuse yesterday.', kind: 'bars', bars: [41, 48, 55, 59, 66, 71, 78, 83, 88, 91], caption: 'Cache hit rate, weeks 1–10' },
  { id: 'feed', eyebrow: 'REVIEW', title: 'Comments on the page, not in Slack', text: 'Reviewers click the preview and leave a note on the exact button.', kind: 'activity', lines: [{ id: 'a', label: 'Priya Raman', meta: 'approved pr-482 · now', tone: 'good' }, { id: 'b', label: 'Diego Sol', meta: 'commented on /checkout · 4m', tone: 'accent' }, { id: 'c', label: 'Kiln bot', meta: 'Lighthouse 98 → 91 · 9m', tone: 'warn' }] },
]

export const integrations = [
  { id: 'github', name: 'GitHub', category: 'Source', text: 'A preview link on every pull request, updated on each push.', connected: true, hue: 260 },
  { id: 'gitlab', name: 'GitLab', category: 'Source', text: 'Merge requests get the same previews and status checks.', hue: 25 },
  { id: 'neon', name: 'Neon', category: 'Database', text: 'A database branch per preview, seeded from your fixtures.', connected: true, hue: 160 },
  { id: 'planetscale', name: 'PlanetScale', category: 'Database', text: 'Deploy requests opened alongside the preview.', hue: 280 },
  { id: 'linear', name: 'Linear', category: 'Issues', text: 'Previews posted on the issue that the branch closes.', hue: 235 },
  { id: 'slack', name: 'Slack', category: 'Messaging', text: 'One message per PR, edited in place as builds finish.', hue: 330 },
  { id: 'sentry', name: 'Sentry', category: 'Monitoring', text: 'Errors from previews tagged with the PR, not prod.', hue: 290 },
  { id: 'playwright', name: 'Playwright', category: 'Testing', text: 'Run your end-to-end suite against every preview URL.', hue: 140 },
]

export const minutes = [
  { value: 500, price: 0 }, { value: 2000, price: 20 }, { value: 6000, price: 50 }, { value: 15000, price: 110 },
  { value: 40000, price: 240 }, { value: 100000, price: 480 },
]
export const included = ['Unlimited previews and seats', 'Database branching', 'Remote build cache', 'SSO on every plan']

export const testimonials = [
  { id: 't1', quote: 'Our designers review the real thing now. Figma comments dropped by half, shipped fixes doubled.', name: 'Rhea Kapoor', role: 'Design lead, Quill' },
  { id: 't2', quote: 'We deleted 300 lines of GitHub Actions YAML. I did a little dance.', name: 'Marco Bellini', role: 'Platform, Overcast' },
  { id: 't3', quote: 'Database branching is the feature. Every preview has real data and nobody touches staging.', name: 'Fatima Zahra', role: 'Staff engineer, Basalt' },
  { id: 't4', quote: 'Boots before I’ve switched tabs. I stopped batching PRs to save on build time.', name: 'Leo Wu', role: 'Frontend, Tidepool' },
  { id: 't5', quote: 'The CLI is better than the dashboard, which is the correct way round.', name: 'Ana Ribeiro', role: 'CTO, Moth' },
]

export const footer = [
  { id: 'product', title: 'Product', links: ['Previews', 'Database branching', 'Build cache', 'CLI'] },
  { id: 'docs', title: 'Docs', links: ['Quickstart', 'kiln.toml', 'Frameworks', 'API'] },
  { id: 'company', title: 'Company', links: ['Blog', 'Changelog', 'Status', 'Security'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.179 128), oklch(0.8 0.179 128))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 128), oklch(0.2 0.05 128))",
  "--ui-ring": "light-dark(oklch(0.52 0.179 128 / 0.24), oklch(0.8 0.179 128 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.179 128 / 0.7), oklch(0.8 0.179 128 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "8px",
  "--ui-font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.179 128), oklch(0.8 0.179 128)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 128), oklch(0.2 0.05 128)); --ui-ring: light-dark(oklch(0.52 0.179 128 / 0.24), oklch(0.8 0.179 128 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.179 128 / 0.7), oklch(0.8 0.179 128 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 8px; --ui-font-sans: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
