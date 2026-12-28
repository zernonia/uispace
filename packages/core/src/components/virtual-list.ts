// Virtual list: thousands of rows of any height, with only the ones near the view in the page. Heights
// are guessed, then measured; when a guess above the reader turns out wrong, the scroll is put right in
// the same frame, so nothing moves under their eyes. New rows can join either end.
import { store } from '../store'

export interface VirtualItem {
  id: string
  title?: string
  text?: string
  meta?: string
  image?: string
}
export interface VirtualRow { item: VirtualItem; id: string; index: number; y: string; at: number; size: number }
type Options = {
  items: VirtualItem[]
  estimate?: number
  show?: string
  follow?: boolean
  label?: string
  onEndReached?: (e: { count: number }) => void
}
const SPARE = 6

/** The row at a height: the last one that starts at or above it. `tops` holds where each row starts, and the end. */
function rowAt(tops: ArrayLike<number>, y: number): number {
  let lo = 0, hi = Math.max(0, tops.length - 2)
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (tops[mid] <= y) lo = mid; else hi = mid - 1 }
  return lo
}

export function createVirtualList(options: Options) {
  let opts = options
  let items = options.items ?? []
  let tops = new Float64Array(1)
  let root: HTMLElement | undefined
  let rows: ResizeObserver | undefined
  let view: ResizeObserver | undefined
  let nodes: MutationObserver | undefined
  let range = { from: 0, to: 0 }
  let held = -1
  // Where a jump is headed, until the reader takes over: rows measured on the way don't make it miss.
  let aim: { index: number; end: boolean } | undefined
  let told = -1
  const sizes = new Map<string, number>()
  const seen = new Map<HTMLElement, string>()
  const guess = () => opts.estimate ?? 64
  const total = () => tops[items.length]
  const measure = () => {
    tops = new Float64Array(items.length + 1)
    for (let i = 0; i < items.length; i++) tops[i + 1] = tops[i] + (sizes.get(items[i].id) ?? guess())
  }
  const row = (index: number): VirtualRow => ({ item: items[index], id: items[index].id, index, y: `${tops[index]}px`, at: index + 1, size: items.length })
  const build = () => {
    const list: VirtualRow[] = []
    for (let i = range.from; i < range.to; i++) list.push(row(i))
    // The row with the focus stays in the page however far it is scrolled away, so the focus isn't lost.
    if (held >= 0 && held < items.length && (held < range.from || held >= range.to)) held < range.from ? list.unshift(row(held)) : list.push(row(held))
    return { rows: list, height: `${total()}px`, label: opts.label ?? 'List', count: items.length }
  }
  const first = () => { measure(); range = { from: 0, to: Math.min(items.length, Math.ceil(640 / guess())) } }
  first()
  const s = store(build())

  const atEnd = () => !!root && root.scrollTop + root.clientHeight >= total() - 6
  const look = (force = false) => {
    if (!root) return
    const top = root.scrollTop, tall = root.clientHeight
    const next = { from: Math.max(0, rowAt(tops, top) - SPARE), to: Math.min(items.length, rowAt(tops, top + tall) + 1 + SPARE) }
    if (force || next.from !== range.from || next.to !== range.to) { range = next; s.set(build()) }
    if (items.length && told !== items.length && top + tall > total() - Math.max(400, tall)) { told = items.length; opts.onEndReached?.({ count: told }) }
  }
  const settle = () => {
    if (!root || !aim) return
    root.scrollTop = aim.end ? total() : tops[Math.min(aim.index, items.length - 1)]
  }
  /** Lays the rows out again and keeps what the reader sees where it is. */
  const again = (change: () => void) => {
    if (!root) { change(); measure(); s.set(build()); return }
    const i = rowAt(tops, root.scrollTop)
    const id = items[i]?.id, into = root.scrollTop - tops[i]
    const stay = opts.follow && (atEnd() || aim?.end)
    change()
    measure()
    const now = items[i]?.id === id ? i : items.findIndex((x) => x.id === id)
    // The box has to be as tall as it will be before it can be scrolled that far.
    root.querySelector<HTMLElement>('[data-slot="virtual-list-rows"]')!.style.height = `${total()}px`
    if (stay) { aim = { index: items.length - 1, end: true }; settle() }
    else if (aim) settle()
    else if (now >= 0) root.scrollTop = tops[now] + into
    look(true)
  }
  const go = (index: number, end = false) => {
    if (index < 0 || !items.length) return
    aim = { index, end }
    settle()
    look()
  }
  const free = () => { aim = undefined }
  const watch = () => {
    if (!root || !rows) return
    const now = new Map([...root.querySelectorAll<HTMLElement>('[data-slot="virtual-list-row"]')].map((e) => [e, e.dataset.id!]))
    for (const e of seen.keys()) if (!now.has(e)) { rows.unobserve(e); seen.delete(e) }
    for (const [e, id] of now) if (seen.get(e) !== id) { if (seen.has(e)) rows.unobserve(e); rows.observe(e); seen.set(e, id) }
  }
  const indexOf = (e: Event) => { const id = (e.target as Element).closest<HTMLElement>('[data-slot="virtual-list-row"]')?.dataset.id; return id === undefined ? -1 : items.findIndex((x) => x.id === id) }
  const onFocus = (e: FocusEvent) => { held = indexOf(e) }
  const onBlur = () => { held = -1 }
  const onScroll = () => look()

  return {
    ...s,
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      rows = new ResizeObserver((list) => {
        const found: [string, number][] = []
        for (const { target } of list) {
          const e = target as HTMLElement, id = e.dataset.id!, h = e.offsetHeight
          if (h && Math.abs((sizes.get(id) ?? guess()) - h) > 0.5) found.push([id, h])
        }
        if (found.length) again(() => { for (const [id, h] of found) sizes.set(id, h) })
      })
      nodes = new MutationObserver(watch)
      nodes.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-id'] })
      view = new ResizeObserver(() => { settle(); look() })
      view.observe(root)
      root.addEventListener('scroll', onScroll, { passive: true })
      for (const k of ['wheel', 'pointerdown', 'touchstart', 'keydown']) root.addEventListener(k, free, { passive: true })
      root.addEventListener('focusin', onFocus)
      root.addEventListener('focusout', onBlur)
      look(true)
      watch()
      if (opts.show) go(items.findIndex((x) => x.id === opts.show))
      else if (opts.follow) go(items.length - 1, true)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onEndReached: next.onEndReached ?? opts.onEndReached } },
    setItems(next: VirtualItem[]) {
      if (next === items) return
      if ((next?.length ?? 0) < told) told = -1
      again(() => { items = next ?? [] })
    },
    setEstimate(estimate: number | undefined) { if (estimate === opts.estimate) return; again(() => { opts = { ...opts, estimate } }) },
    setShow(id: string | undefined) { if (id === opts.show) return; opts = { ...opts, show: id }; if (id) go(items.findIndex((x) => x.id === id)) },
    setFollow(follow: boolean | undefined) { opts = { ...opts, follow } },
    setLabel(label: string | undefined) { opts = { ...opts, label }; s.set({ label: label ?? 'List' }) },
    /** Brings a row to the top of the view: pass its id. */
    jump(id: string) { go(items.findIndex((x) => x.id === id)) },
    destroy() {
      rows?.disconnect(); view?.disconnect(); nodes?.disconnect()
      root?.removeEventListener('scroll', onScroll)
      for (const k of ['wheel', 'pointerdown', 'touchstart', 'keydown']) root?.removeEventListener(k, free)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('focusout', onBlur)
      seen.clear()
      root = undefined
    },
  }
}
