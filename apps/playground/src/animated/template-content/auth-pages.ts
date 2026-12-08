// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Sign-in, sign-up and 404 for Tally. Replace the brand and the copy.
export const providers = ['Google', 'Apple']

export const roles = ['Designer', 'Photographer', 'Architect', 'Something else']

export const plans = [
  { id: 'solo', name: 'Solo', price: 'Free', text: 'Five invoices a month.' },
  { id: 'studio', name: 'Studio', price: '$24 / mo', text: 'Unlimited, with bank matching.' },
  { id: 'agency', name: 'Agency', price: '$79 / mo', text: 'Ten seats and approvals.' },
]

export const lost = [
  { id: 'invoices', label: 'Invoices', text: 'Everything you’ve sent.' },
  { id: 'clients', label: 'Clients', text: 'Who owes what.' },
  { id: 'help', label: 'Help centre', text: 'Guides and answers.' },
]

export const cookies = [
  { id: 'essential', label: 'Essential', text: 'Keeps you signed in and your invoices safe.', required: true },
  { id: 'analytics', label: 'Analytics', text: 'Tells us which screens are confusing.' },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 162), oklch(0.8 0.153 162))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 162), oklch(0.2 0.05 162))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 162 / 0.24), oklch(0.8 0.153 162 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 162 / 0.7), oklch(0.8 0.153 162 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "12px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 162), oklch(0.8 0.153 162)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 162), oklch(0.2 0.05 162)); --ui-ring: light-dark(oklch(0.52 0.153 162 / 0.24), oklch(0.8 0.153 162 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 162 / 0.7), oklch(0.8 0.153 162 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 12px"
