// A changelog on a timeline: the line fills as you scroll down it and each release's dot
// lights as the line reaches it. Older releases load in below.
import { store } from '../store'

export interface Release { id: string; version: string; date: string; title: string; tag?: 'new' | 'improved' | 'fixed'; changes: string[] }

export function createChangelogTimeline(options: { title: string; subtitle?: string; items: Release[]; limit?: number }) {
  let items = options.items ?? []
  let limit = options.limit ?? 3
  let root: HTMLElement | undefined
  let raf = 0
  let progress = 0
  let passed = new Set<string>()
  const date = (d: string) => {
    const t = Date.parse(d)
    return Number.isNaN(t) ? d : new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' }).format(t)
  }
  const view = () => ({
    entries: items.slice(0, limit).map((r, index) => ({ ...r, index, tag: r.tag ?? 'new', when: date(r.date), passed: passed.has(r.id), changes: r.changes.map((c, i) => ({ id: `${i}`, text: c })) })),
    more: items.length > limit,
    rest: `Show older releases (${Math.max(items.length - limit, 0)})`,
    progress: `${progress}`,
  })
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', ...view() })
  const measure = () => {
    raf = 0
    const list = root?.querySelector<HTMLElement>('[data-slot="changelog-timeline-list"]')
    if (!list) return
    const r = list.getBoundingClientRect()
    const line = innerHeight * 0.6
    progress = Math.max(0, Math.min(1, (line - r.top) / Math.max(r.height, 1)))
    const next = new Set<string>()
    list.querySelectorAll<HTMLElement>('[data-slot="changelog-timeline-entry"]').forEach((e) => {
      if (e.getBoundingClientRect().top + 14 <= line && e.dataset.id) next.add(e.dataset.id)
    })
    const changed = next.size !== passed.size || [...next].some((id) => !passed.has(id))
    passed = next
    if (changed || s.getState().progress !== `${progress}`) s.set(view())
  }
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(measure)
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      addEventListener('scroll', onScroll, { passive: true, capture: true })
      addEventListener('resize', onScroll)
      onScroll()
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: Release[]) {
      items = v ?? []
      s.set(view())
      onScroll()
    },
    setLimit(v: number | undefined) {
      limit = v ?? 3
      s.set(view())
      onScroll()
    },
    more() {
      limit = items.length
      s.set(view())
      onScroll()
    },
    destroy() {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', onScroll, { capture: true })
      removeEventListener('resize', onScroll)
    },
  }
}
