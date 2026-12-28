// Masonry: tiles of any height in even columns, each going up as far as it can. `packMasonry` is the
// sum, `masonry` runs it on any element's children, and `createMasonry` is the component.
//
// A tile's place is its own left and top; only the way there is a transform, and it is gone on
// arrival, so popups, fixed children and text inside a tile behave as anywhere else. A tile that grows
// pushes down the ones below it and never sends one to another column.
import { spring, type SpringRun } from '../physics'
import { store } from '../store'
import { scrollerOf } from './scroll-stack'

export type MasonryPack = 'order' | 'level'
export interface MasonryTile {
  height: number
  /** How many columns it is wide. */
  span?: number
}
export interface MasonryItem {
  id: string
  title?: string
  text?: string
  /** A small line under the words: who, when, how much. */
  meta?: string
  image?: string
  /** What the picture shows. Leave it out when the title already says so. */
  alt?: string
  /** The picture's size in pixels, so its room is kept before it loads. */
  width?: number
  height?: number
  /** Makes the whole tile a link. */
  href?: string
  color?: string
  /** How many columns it is wide. */
  span?: number
}

/**
 * Which column each tile goes in, and how far down. `order` puts each tile in the column that is
 * shortest so far, so they read roughly in order; `level` moves them about so the columns end together.
 * `keep` holds the columns of tiles that already have one.
 */
export function packMasonry(
  tiles: MasonryTile[],
  columns: number,
  { gap = 16, pack = 'order', keep = [] }: { gap?: number; pack?: MasonryPack; keep?: (number | undefined)[] } = {},
): { column: number[]; top: number[]; height: number } {
  const n = Math.max(1, Math.floor(columns))
  const span = tiles.map((t) => Math.max(1, Math.min(n, Math.floor(t.span ?? 1))))
  const column: number[] = []
  const top: number[] = []
  const at = Array<number>(n).fill(0)
  const under = (c: number, s: number) => Math.max(...at.slice(c, c + s))
  const put = (i: number, c: number) => {
    column[i] = c
    top[i] = under(c, span[i])
    for (let k = c; k < c + span[i]; k++) at[k] = top[i] + tiles[i].height + gap
  }
  const best = (s: number) => {
    let c = 0
    for (let k = 1; k + s <= n; k++) if (under(k, s) < under(c, s) - 0.5) c = k
    return c
  }
  const kept = (i: number) => (keep[i] !== undefined && keep[i]! + span[i] <= n ? keep[i]! : undefined)
  const all = tiles.map((_, i) => i)

  if (pack === 'order') for (const i of all) put(i, kept(i) ?? best(span[i]))
  else {
    // Wide tiles first, across the top; then the rest, tallest first, each in the shortest column.
    const wide = all.filter((i) => span[i] > 1)
    const rest = all.filter((i) => span[i] === 1)
    for (const i of wide) put(i, kept(i) ?? best(span[i]))
    const total = [...at]
    const into = (i: number, c: number) => { column[i] = c; total[c] += tiles[i].height + gap }
    const loose = rest.filter((i) => kept(i) === undefined)
    for (const i of rest) if (kept(i) !== undefined) into(i, kept(i)!)
    for (const i of [...loose].sort((a, b) => tiles[b].height - tiles[a].height)) into(i, total.indexOf(Math.min(...total)))
    // Then trade between the longest and the shortest column while that brings them closer.
    for (let round = 0; round < 60; round++) {
      const long = total.indexOf(Math.max(...total)), short = total.indexOf(Math.min(...total))
      const apart = total[long] - total[short]
      let least = apart, pick: [number, number, number] | undefined
      for (const a of loose) if (column[a] === long) for (const b of [-1, ...loose]) {
        if (b >= 0 && column[b] !== short) continue
        const moved = tiles[a].height - (b < 0 ? -gap : tiles[b].height)
        const left = Math.abs(apart - 2 * moved)
        if (moved > 0 && left < least - 1) least = left, pick = [a, b, moved]
      }
      if (!pick) break
      const [a, b, moved] = pick
      column[a] = short
      if (b >= 0) column[b] = long
      total[long] -= moved
      total[short] += moved
    }
    for (const i of rest) put(i, column[i])
  }
  return { column, top, height: Math.max(0, Math.max(...at) - gap) }
}

export interface MasonryOptions {
  /** The least a column may be, in pixels. As many as fit are used. */
  columnWidth?: number
  /** Never more columns than this. */
  maxColumns?: number
  gap?: number
  pack?: MasonryPack
  /** Which elements are tiles. All children unless you say. */
  tiles?: string
  /** How many columns a tile takes. */
  span?: (tile: HTMLElement) => number
}
type Place = { x: number; y: number; w: number; h: number; column: number }
type Way = { dx: number; dy: number }

/**
 * Lays out an element's own children as masonry and keeps it so while they come, go, grow and the page
 * changes width. `ready` says when the first layout has settled.
 */
export function masonry(root: HTMLElement, options: MasonryOptions = {}) {
  let opts = options
  const places = new Map<HTMLElement, Place>()
  const ways = new Map<HTMLElement, Way>()
  let columns = 0
  let width = 0
  let run: SpringRun | undefined
  // The wall's own height goes along with its tiles, so what follows it on the page isn't thrown.
  let tall = 0
  let extra = 0
  let frame = 0
  let quiet: ReturnType<typeof setTimeout> | undefined
  let latest: ReturnType<typeof setTimeout> | undefined
  let settled = false
  let done!: () => void
  const ready = new Promise<void>((r) => { done = r })
  const gap = () => opts.gap ?? 16
  const tiles = () => ([...root.children] as HTMLElement[]).filter((e) => (opts.tiles ? e.matches(opts.tiles) : true))
  const clear = (tile: HTMLElement) => { for (const p of ['position', 'inset-inline-start', 'top', 'width', 'translate', 'box-sizing']) tile.style.removeProperty(p) }
  const rtl = () => getComputedStyle(root).direction === 'rtl'

  const size = () => { root.style.height = `${(tall + extra).toFixed(2)}px` }
  /** Carries every tile from where it is seen to its new place, all on one spring. */
  const travel = () => {
    run?.stop()
    const from = [...ways].map(([tile, way]) => ({ tile, way, dx: way.dx, dy: way.dy }))
    const more = extra
    const step = (t: number) => {
      for (const f of from) {
        f.way.dx = f.dx * (1 - t)
        f.way.dy = f.dy * (1 - t)
        f.tile.style.translate = `${f.way.dx.toFixed(2)}px ${f.way.dy.toFixed(2)}px`
      }
      extra = more * (1 - t)
      size()
    }
    step(0)
    const mine = spring(0, 1, 0, step, { response: 0.46, damping: 0.86, el: root })
    run = mine
    mine.done.then(() => {
      if (run !== mine) return
      run = undefined
      for (const [tile] of ways) tile.style.removeProperty('translate')
      ways.clear()
    })
  }

  const layout = (fresh = false, animate = settled) => {
    cancelAnimationFrame(frame)
    frame = 0
    const w = root.clientWidth - parseFloat(getComputedStyle(root).paddingLeft) - parseFloat(getComputedStyle(root).paddingRight)
    const list = tiles()
    if (w <= 0) return
    const g = gap()
    const fit = Math.max(1, Math.min(opts.maxColumns ?? Infinity, Math.floor((w + g) / ((opts.columnWidth ?? 240) + g))))
    if (fit !== columns) fresh = true
    columns = fit
    width = w
    const one = (w - g * (fit - 1)) / fit
    // Tiles that were here keep their column when new ones only join the end; anything else is laid out anew.
    const old = [...places.keys()].filter((t) => list.includes(t))
    const added = list.filter((t) => !places.has(t))
    if (!settled || old.length !== places.size || old.some((t, i) => list[i] !== t)) fresh = true
    const spans = list.map((t) => Math.max(1, Math.min(fit, Math.floor(opts.span?.(t) ?? 1))))
    if (list.some((t, i) => places.has(t) && Math.abs(places.get(t)!.w - (one * spans[i] + g * (spans[i] - 1))) > 0.5) && spans.some((s) => s > 1)) fresh = true
    root.style.position = 'relative'
    list.forEach((tile, i) => {
      const s = tile.style
      const wide = `${(one * spans[i] + g * (spans[i] - 1)).toFixed(2)}px`
      if (s.position !== 'absolute') { s.position = 'absolute'; s.boxSizing = 'border-box' }
      if (s.width !== wide) s.width = wide
    })
    const heights = list.map((t) => t.offsetHeight)
    const packed = packMasonry(heights.map((height, i) => ({ height, span: spans[i] })), fit, { gap: g, pack: opts.pack, keep: fresh ? [] : list.map((t) => places.get(t)?.column) })
    const side = rtl() ? -1 : 1
    const pad = { x: parseFloat(getComputedStyle(root).paddingInlineStart) || 0, y: parseFloat(getComputedStyle(root).paddingTop) || 0 }
    let moves = false
    const was = new Map(places)
    places.clear()
    list.forEach((tile, i) => {
      const next: Place = { x: packed.column[i] * (one + g), y: packed.top[i], w: parseFloat(tile.style.width), h: heights[i], column: packed.column[i] }
      const old = was.get(tile)
      places.set(tile, next)
      tile.style.insetInlineStart = `${(pad.x + next.x).toFixed(2)}px`
      tile.style.top = `${(pad.y + next.y).toFixed(2)}px`
      if (!old) {
        if (animate) tile.setAttribute('data-enter', '')
        return
      }
      // Growing and resizing follow at once; a new arrangement is travelled to.
      if (!animate || !fresh) return
      const way = ways.get(tile) ?? { dx: 0, dy: 0 }
      const dx = way.dx + (old.x - next.x) * side
      const dy = way.dy + old.y - next.y
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return
      ways.set(tile, { dx, dy })
      moves = true
    })
    for (const tile of was.keys()) if (!places.has(tile)) { watch.unobserve(tile); ways.delete(tile); if (!tile.isConnected || tile.parentElement !== root) clear(tile) }
    for (const tile of added) watch.observe(tile)
    const pads = parseFloat(getComputedStyle(root).paddingBottom) + pad.y
    const next = packed.height + (getComputedStyle(root).boxSizing === 'border-box' ? pads + root.offsetHeight - root.clientHeight : 0)
    if (animate && fresh && Math.abs(tall + extra - next) > 0.5) { extra += tall - next; moves = true }
    tall = next
    size()
    root.setAttribute('data-columns', String(fit))
    if (moves) travel()
  }
  const settle = () => {
    if (settled) return
    settled = true
    clearTimeout(quiet)
    clearTimeout(latest)
    root.setAttribute('data-ready', '')
    done()
  }
  const watch = new ResizeObserver(() => {
    const w = root.clientWidth
    frame ||= requestAnimationFrame(() => layout())
    // Until fonts and late parts have come to rest, columns are still being chosen and nothing travels.
    if (!settled && w) { clearTimeout(quiet); quiet = setTimeout(settle, 180) }
  })
  const children = new MutationObserver(() => {
    const list = tiles()
    if (list.length !== places.size || list.some((t, i) => [...places.keys()][i] !== t)) layout()
  })
  // A picture with no size given changes its tile when it arrives: arrange again, as if it had been known.
  const loaded = (e: Event) => {
    const tile = [...places.keys()].find((t) => t.contains(e.target as Node))
    if (tile && Math.abs(tile.offsetHeight - places.get(tile)!.h) > 1) layout(true)
  }
  const entered = (e: AnimationEvent) => { if ((e.target as HTMLElement).parentElement === root) (e.target as HTMLElement).removeAttribute('data-enter') }

  layout(true, false)
  watch.observe(root)
  children.observe(root, { childList: true })
  root.addEventListener('load', loaded, true)
  root.addEventListener('animationend', entered)
  latest = setTimeout(settle, 1500)

  return {
    ready,
    /** How many columns there are now. */
    get columns() { return columns },
    /** Arrange everything again. Only needed after a change it can't see, such as a new `span`. */
    layout: () => layout(true),
    update(next: MasonryOptions) {
      const same = (['columnWidth', 'maxColumns', 'gap', 'pack'] as const).every((k) => (next[k] ?? opts[k]) === opts[k] && !(k in next && next[k] !== opts[k]))
      opts = { ...opts, ...next }
      if (!same) layout(true)
    },
    destroy() {
      run?.stop()
      watch.disconnect()
      children.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(quiet)
      clearTimeout(latest)
      root.removeEventListener('load', loaded, true)
      root.removeEventListener('animationend', entered)
      for (const tile of places.keys()) { clear(tile); tile.removeAttribute('data-enter') }
      places.clear()
      for (const p of ['position', 'height']) root.style.removeProperty(p)
      for (const a of ['data-ready', 'data-columns']) root.removeAttribute(a)
    },
  }
}

type Options = {
  items: MasonryItem[]
  columnWidth?: number
  maxColumns?: number
  gap?: number
  pack?: MasonryPack
  label?: string
  onEndReached?: (e: { count: number }) => void
}

export function createMasonry(options: Options) {
  let opts = options
  let wall: ReturnType<typeof masonry> | undefined
  let end: IntersectionObserver | undefined
  let mark: HTMLElement | null = null
  let told = -1
  let looking = 0
  const s = store({ items: options.items ?? [], label: options.label ?? '', min: `${options.columnWidth ?? 240}px`, gap: `${options.gap ?? 16}px` })
  const span = (tile: HTMLElement) => s.getState().items.find((i) => i.id === tile.dataset.id)?.span ?? 1
  // An observer speaks only when something changes, so it is asked again once the new tiles are in.
  const look = () => {
    if (!end || !mark) return
    cancelAnimationFrame(looking)
    looking = requestAnimationFrame(() => { end!.unobserve(mark!); end!.observe(mark!) })
  }
  return {
    ...s,
    mount(node?: HTMLElement) {
      if (!node) return
      wall = masonry(node, { columnWidth: opts.columnWidth, maxColumns: opts.maxColumns, gap: opts.gap, pack: opts.pack, tiles: '[data-slot="masonry-item"]', span })
      mark = node.querySelector('[data-slot="masonry-end"]')
      const from = scrollerOf(node)
      end = new IntersectionObserver((seen) => {
        const { items } = s.getState()
        if (!seen.at(-1)?.isIntersecting || !items.length || told === items.length) return
        told = items.length
        opts.onEndReached?.({ count: told })
      }, { root: from instanceof HTMLElement ? from : null, rootMargin: '0px 0px 600px 0px' })
      // Not before the first layout: until then the end is wherever the plain list ends.
      void wall.ready.then(look)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onEndReached: next.onEndReached ?? opts.onEndReached } },
    setItems(items: MasonryItem[]) {
      if (items === s.getState().items) return
      if ((items?.length ?? 0) < told) told = -1
      s.set({ items: items ?? [] })
      look()
    },
    setColumnWidth(columnWidth: number | undefined) { opts = { ...opts, columnWidth }; s.set({ min: `${columnWidth ?? 240}px` }); wall?.update({ columnWidth }) },
    setMaxColumns(maxColumns: number | undefined) { opts = { ...opts, maxColumns }; wall?.update({ maxColumns }) },
    setGap(gap: number | undefined) { opts = { ...opts, gap }; s.set({ gap: `${gap ?? 16}px` }); wall?.update({ gap }) },
    setPack(pack: MasonryPack | undefined) { opts = { ...opts, pack }; wall?.update({ pack }) },
    setLabel(label: string | undefined) { s.set({ label: label ?? '' }) },
    /** Arranges the tiles again. It does so by itself when they come, go or change size. */
    layout() { wall?.layout() },
    destroy() {
      cancelAnimationFrame(looking)
      end?.disconnect()
      wall?.destroy()
      wall = undefined
    },
  }
}
