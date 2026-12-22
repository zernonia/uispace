// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Volta: fast EV charging along the motorways. Replace the screens, the numbers and the prices.
import type { PhoneScreen } from '@uispace/core/blocks/hero-app'
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { CompareRow } from '@uispace/core/blocks/features-compare'
import type { Platform } from '@uispace/core/blocks/cta-download'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const screens: PhoneScreen[] = [
  { id: 'charge', title: 'Charging · Bay 4', stat: '18 min', label: '10% → 80% · 350 kW', hue: 95, bars: [30, 55, 78, 92, 96, 90, 80] },
  { id: 'route', title: 'Route to Edinburgh', stat: '2 stops', label: 'Arrive with 24%', hue: 180, bars: [80, 62, 44, 90, 70, 52, 24] },
  { id: 'bill', title: 'This month', stat: '£41', label: '312 kWh · saved £188', hue: 140, bars: [40, 52, 38, 60, 48, 66, 58] },
]

export const numbers = [
  { id: 'n1', value: 412, label: 'Charging hubs', suffix: '' },
  { id: 'n2', value: 99.4, label: 'Chargers working right now', suffix: '%', decimals: 1 },
  { id: 'n3', value: 18, label: 'Minutes for 10–80%', suffix: ' min' },
  { id: 'n4', value: 100, label: 'Renewable electricity', suffix: '%' },
]

export const story: ScrollFeature[] = [
  { id: 's1', title: 'Plan the trip', text: 'Volta picks your stops by battery, weather and which bays are free when you arrive.', hue: 95, stat: 'Plan', lines: [{ id: 'a', label: 'Leeds', meta: '92%', tone: 'good' }, { id: 'b', label: 'Tebay hub, 14:10', meta: '4 bays free', tone: 'accent' }, { id: 'c', label: 'Edinburgh', meta: '31% on arrival' }] },
  { id: 's2', title: 'Plug in, walk away', text: 'No app tapping at the bay: your car is recognised and charging starts.', hue: 160, stat: 'Plug', lines: [{ id: 'a', label: 'Car recognised', meta: '2 s', tone: 'good' }, { id: 'b', label: 'Charging', meta: '187 kW', tone: 'accent' }, { id: 'c', label: 'To 80%', meta: '18 min' }] },
  { id: 's3', title: 'Back on the road', text: 'A message when you hit 80%, and coffee is on us if a charger is ever slow.', hue: 200, stat: 'Go', lines: [{ id: 'a', label: '80%, ready', meta: '14:31', tone: 'good' }, { id: 'b', label: 'Charged', meta: '41 kWh' }, { id: 'c', label: 'To Edinburgh', meta: '1 h 55' }] },
]

export const versus: CompareRow[] = [
  { id: 'c1', label: 'Chargers working at any moment', us: '99.4%', them: '~85%' },
  { id: 'c2', label: 'Plug and charge, no app', us: true, them: false },
  { id: 'c3', label: 'Toilets, coffee and a roof at every hub', us: true, them: false },
  { id: 'c4', label: 'Price per kWh, members', us: '39p', them: '69–79p' },
]

export const plans = [
  { id: 'payg', name: 'Pay as you go', monthly: 0, yearly: 0, blurb: '59p per kWh.', features: ['Every hub', 'Plug and charge', 'Route planner'], cta: 'Get the app' },
  { id: 'member', name: 'Member', monthly: 8, yearly: 72, blurb: '39p per kWh.', features: ['Cheaper charging', 'Reserve a bay', 'Free coffee', 'Family cars'], cta: 'Join', featured: true },
  { id: 'fleet', name: 'Fleet', monthly: 5, yearly: 48, blurb: 'Per vehicle, one invoice.', features: ['Fleet dashboard', 'Driver cards', 'Monthly invoice', 'Depot charging'], cta: 'Talk to us' },
]

export const platforms: Platform[] = [
  { id: 'ios', label: 'iPhone', detail: 'iOS 17 and up' },
  { id: 'android', label: 'Android', detail: 'Android 10 and up' },
  { id: 'car', label: 'In the car', detail: 'CarPlay and Android Auto' },
]

export const footer: FooterColumn[] = [
  { id: 'charge', title: 'Charge', links: ['Find a hub', 'Prices', 'Membership', 'Fleet'] },
  { id: 'help', title: 'Help', links: ['How to charge', 'Your car', 'Report a charger', 'Support'] },
  { id: 'us', title: 'Volta', links: ['About', 'Sustainability', 'Host a hub', 'Careers'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 110), oklch(0.8 0.187 110))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 110), oklch(0.2 0.05 110))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 110 / 0.24), oklch(0.8 0.187 110 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 110 / 0.7), oklch(0.8 0.187 110 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "14px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 110), oklch(0.8 0.187 110)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 110), oklch(0.2 0.05 110)); --ui-ring: light-dark(oklch(0.52 0.187 110 / 0.24), oklch(0.8 0.187 110 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 110 / 0.7), oklch(0.8 0.187 110 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 14px"
