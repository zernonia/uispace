// Breadcrumb: where you are, as a trail of links; the last crumb is the current page.
// Long trails collapse their middle into an ellipsis that expands on click.
import { store } from '../store'

export interface Crumb { id: string; label: string; href?: string }
export interface BreadcrumbEntry { id: string; label: string; href?: string; current: boolean; ellipsis: boolean }

export function createBreadcrumb(options: { items: Crumb[]; max?: number }) {
  let items = options.items ?? []
  let max = options.max ?? 4
  let expanded = false
  const build = (): BreadcrumbEntry[] => {
    const all = items.map((c, i) => ({ ...c, current: i === items.length - 1, ellipsis: false }))
    if (expanded || all.length <= max) return all
    return [all[0], { id: '…', label: '…', current: false, ellipsis: true }, ...all.slice(all.length - Math.max(1, max - 2))]
  }
  const s = store({ entries: build() })
  const update = () => s.set({ entries: build() })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setItems(next: Crumb[]) {
      items = next ?? []
      update()
    },
    setMax(next: number | undefined) {
      max = next ?? 4
      update()
    },
    expand() {
      expanded = true
      update()
    },
    destroy() {},
  }
}
