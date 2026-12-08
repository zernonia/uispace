// A product screen drawn in markup: browser chrome, a sidebar and a table, with real-looking
// rows. Shared by the blocks that show "the app" (hero-product, features-showcase).
export type AppTone = 'good' | 'warn' | 'bad' | 'neutral' | 'accent'
export interface AppRow { id: string; cells: string[]; status?: string; tone?: AppTone }
export interface AppStat { label: string; value: string; delta?: string }
export interface AppScreen {
  /** The product's name, shown in the sidebar. */
  name: string
  /** The address in the browser bar. */
  url?: string
  /** Sidebar links; `active` marks the current one. */
  nav: string[]
  active?: string
  heading: string
  /** A button in the screen's header, e.g. "New invoice". */
  action?: string
  stats?: AppStat[]
  columns: string[]
  rows: AppRow[]
}

const initials = (s: string) => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/** The screen as the template draws it: ids for every list, the first cell with initials. */
export function appView(a: AppScreen | undefined) {
  const app = a ?? { name: '', nav: [], heading: '', columns: [], rows: [] }
  const active = app.active ?? app.nav[0]
  return {
    name: app.name,
    mark: initials(app.name).slice(0, 1),
    url: app.url ?? '',
    nav: app.nav.map((label, index) => ({ id: `${index}`, label, active: label === active, index })),
    heading: app.heading,
    action: app.action ?? '',
    stats: (app.stats ?? []).map((s, index) => ({ id: `${index}`, label: s.label, value: s.value, delta: s.delta ?? '', index })),
    hasStats: (app.stats ?? []).length > 0,
    columns: [...app.columns, ...(app.rows.some((r) => r.status) ? [''] : [])].map((label, index) => ({ id: `${index}`, label })),
    rows: app.rows.map((r, index) => ({
      id: r.id,
      index,
      lead: r.cells[0] ?? '',
      avatar: initials(r.cells[0] ?? ''),
      cells: r.cells.slice(1).map((text, i) => ({ id: `${i}`, text })),
      status: r.status ?? '',
      tone: r.tone ?? 'neutral',
    })),
  }
}
export type AppView = ReturnType<typeof appView>
