// Table of contents: links to the headings of a page; as you scroll, the current section
// lights up and a pill (the marker) slides behind its link.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface TocEntry { id: string; label: string; depth?: number }
export interface TocRow { id: string; label: string; depth: number; active: boolean }

const SPRING = { type: 'spring', stiffness: 360, damping: 32 } as const

export function createToc(options: { items: TocEntry[]; container?: string; onNavigate?: (e: { id: string }) => void }) {
  let opts = options
  let items = options.items ?? []
  let active = items[0]?.id ?? null
  let root: HTMLElement | undefined
  let observer: IntersectionObserver | undefined
  const visible = new Set<string>()
  // A clicked link stays current while the scroll it started runs, and after it, until the page is
  // scrolled again: near the end a section can't reach the top, so where it stops can't tell.
  let pinned: string | null = null
  let rest: number | null = null
  let settle: ReturnType<typeof setTimeout> | undefined
  let detach = () => {}
  const rows = () => items.map((i) => ({ id: i.id, label: i.label, depth: i.depth ?? 0, active: i.id === active }))
  const s = store({ rows: rows() as TocRow[] })
  const marker = (instant = false) => {
    if (!root) return
    const link = root.querySelector<HTMLElement>(`[data-slot="toc-link"][data-id="${CSS.escape(active ?? '')}"]`)
    const m = root.querySelector<HTMLElement>('[data-slot="toc-marker"]')
    if (!link || !m) return
    const to = { translateY: link.offsetTop, height: link.offsetHeight }
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) Object.assign(m.style, { transform: `translateY(${to.translateY}px)`, height: `${to.height}px` })
    else animate(m, { ...to, ...timing(SPRING, m) })
  }
  const setActive = (id: string | null) => {
    if (!id || id === active) return
    active = id
    s.set({ rows: rows() })
    requestAnimationFrame(() => marker())
  }
  // The scroll container holding the sections: an ancestor matching `container`, else the page.
  const scroller = () => (opts.container ? (root?.closest(opts.container) ?? document.querySelector(opts.container)) : root?.querySelector('[data-slot="toc-content"]')) as HTMLElement | null
  const page = () => scroller() ?? document.documentElement
  // The last sections can be too short to reach the top: at the very end the last one is current,
  // otherwise the first visible one in document order.
  const pick = () => {
    if (pinned) return
    const el = page()
    if (el.scrollTop > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 2) return setActive(items.at(-1)?.id ?? null)
    const first = items.find((i) => visible.has(i.id))
    if (first) setActive(first.id)
  }
  const watch = () => {
    observer?.disconnect()
    visible.clear()
    const box = scroller()
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id)
          else visible.delete(e.target.id)
        }
        pick()
      },
      { root: box, rootMargin: '0px 0px -55% 0px' },
    )
    detach()
    const target: HTMLElement | Window = box ?? window
    const ends = 'onscrollend' in window
    const settled = () => {
      if (pinned) rest = page().scrollTop
    }
    const onScroll = () => {
      if (pinned && rest === null) {
        clearTimeout(settle)
        if (!ends) settle = setTimeout(settled, 140)
        return
      }
      if (pinned && Math.abs(page().scrollTop - rest!) < 4) return
      pinned = rest = null
      pick()
    }
    target.addEventListener('scroll', onScroll, { passive: true })
    if (ends) target.addEventListener('scrollend', settled)
    detach = () => {
      target.removeEventListener('scroll', onScroll)
      target.removeEventListener('scrollend', settled)
    }
    const scope = box ?? document
    for (const i of items) {
      const el = scope.querySelector(`#${CSS.escape(i.id)}`)
      if (el) observer.observe(el)
    }
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      watch()
      requestAnimationFrame(() => marker(true))
    },
    setOptions(next: { onNavigate?: (e: { id: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: TocEntry[]) {
      items = next ?? []
      s.set({ rows: rows() })
      watch()
    },
    go(id: string) {
      const box = scroller()
      const target = (box ?? document).querySelector<HTMLElement>(`#${CSS.escape(id)}`)
      if (target) {
        const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        if (box) box.scrollTo({ top: target.offsetTop - box.offsetTop - 8, behavior: smooth })
        else target.scrollIntoView({ behavior: smooth, block: 'start' })
      }
      pinned = id
      rest = null
      // Already there: no scroll will come to settle it.
      clearTimeout(settle)
      settle = setTimeout(() => (rest = page().scrollTop), 900)
      setActive(id)
      opts.onNavigate?.({ id })
    },
    destroy() {
      observer?.disconnect()
      detach()
      clearTimeout(settle)
    },
  }
}
