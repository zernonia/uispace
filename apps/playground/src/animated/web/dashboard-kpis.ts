// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardKpis, type DashboardKpisElement } from '@registry/web/dashboard-kpis'
import { kpis } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardKpis()

  const el = document.createElement('us-dashboard-kpis') as DashboardKpisElement
  const apply = () => {
    el.items = kpis
  }
  apply()


  root.append(el)
}
