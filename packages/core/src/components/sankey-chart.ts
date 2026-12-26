// Sankey chart: where an amount comes from and where it goes, as ribbons as wide as their share.
// Pointing at a stop lights everything that runs through it, with light travelling along the way.
import { store } from '../store'
import { formatter } from './chart-scale'
import { seriesColor, tweener, whenVisible } from './chart-kit'

export type SankeyStop = { id: string; label: string; color?: string }
export type SankeyFlow = { from: string; to: string; value: number }
type Options = { stops: SankeyStop[]; flows: SankeyFlow[]; label?: string; format?: Intl.NumberFormatOptions; onPick?: (e: { stop: SankeyStop }) => void }
type Placed = { col: number; value: number; in: number; out: number; y: number; h: number }

const W = 1000, H = 460, BAR = 12, GAP = 18

/** Columns, heights and positions: stops go in the column after everything that feeds them, then
 *  settle beside what they are tied to. */
export function layoutSankey(stops: SankeyStop[], flows: SankeyFlow[]) {
  const ids = new Set(stops.map((s) => s.id)), use = flows.filter((f) => f.value > 0 && ids.has(f.from) && ids.has(f.to) && f.from !== f.to)
  const at = new Map<string, Placed>(stops.map((s) => [s.id, { col: 0, value: 0, in: 0, out: 0, y: 0, h: 0 }]))
  for (const f of use) { at.get(f.from)!.out += f.value; at.get(f.to)!.in += f.value }
  // A loop would push columns for ever: as many rounds as there are stops is enough without one.
  for (let i = 0, moved = true; moved && i < stops.length; i++) { moved = false; for (const f of use) { const a = at.get(f.from)!, b = at.get(f.to)!; if (b.col <= a.col) { b.col = Math.min(stops.length - 1, a.col + 1); moved = true } } }
  const last = Math.max(1, ...[...at.values()].map((p) => p.col))
  // What nothing leaves ends at the far side.
  for (const [id, p] of at) { p.value = Math.max(p.in, p.out); if (!p.out && p.in) p.col = last; if (!p.in && p.out) p.col = Math.max(0, Math.min(...use.filter((f) => f.from === id).map((f) => at.get(f.to)!.col)) - 1) }
  const cols = Array.from({ length: last + 1 }, (_, c) => stops.filter((s) => at.get(s.id)!.col === c && at.get(s.id)!.value > 0).map((s) => s.id))
  const k = Math.min(...cols.filter((c) => c.length).map((c) => (H - GAP * (c.length - 1)) / Math.max(1e-9, c.reduce((s, id) => s + at.get(id)!.value, 0))))
  const stack = (c: string[]) => { let y = (H - c.reduce((s, id) => s + at.get(id)!.h + GAP, -GAP)) / 2; for (const id of c) { at.get(id)!.y = y; y += at.get(id)!.h + GAP } }
  for (const c of cols) { for (const id of c) at.get(id)!.h = Math.max(2, at.get(id)!.value * k); stack(c) }
  const mid = (id: string) => at.get(id)!.y + at.get(id)!.h / 2
  const pull = (id: string, ends: 'from' | 'to') => { const other = ends === 'from' ? 'to' : 'from', mine = use.filter((f) => f[other] === id); const w = mine.reduce((s, f) => s + f.value, 0); return w ? mine.reduce((s, f) => s + mid(f[ends]) * f.value, 0) / w : mid(id) }
  for (let round = 0; round < 24; round++) {
    const fwd = round % 2 === 0, order = fwd ? cols : [...cols].reverse()
    for (const c of order) {
      const want = new Map(c.map((id) => [id, pull(id, fwd ? 'from' : 'to')]))
      c.sort((a, b) => want.get(a)! - want.get(b)!)
      for (const id of c) at.get(id)!.y = want.get(id)! - at.get(id)!.h / 2
      // Apart by the gap, inside the box: down from the top, then up from the bottom.
      let y = 0
      for (const id of c) { const p = at.get(id)!; p.y = Math.max(p.y, y); y = p.y + p.h + GAP }
      y = H
      for (const id of [...c].reverse()) { const p = at.get(id)!; p.y = Math.min(p.y, y - p.h); y = p.y - GAP }
    }
  }
  const from = new Map<string, number>(), to = new Map<string, number>()
  const links = use.map((f, i) => ({ f, i, h: f.value * k, y0: 0, y1: 0 }))
  for (const l of [...links].sort((a, b) => mid(a.f.to) - mid(b.f.to))) { const y = from.get(l.f.from) ?? 0; l.y0 = at.get(l.f.from)!.y + y + l.h / 2; from.set(l.f.from, y + l.h) }
  for (const l of [...links].sort((a, b) => mid(a.f.from) - mid(b.f.from))) { const y = to.get(l.f.to) ?? 0; l.y1 = at.get(l.f.to)!.y + y + l.h / 2; to.set(l.f.to, y + l.h) }
  return { at, links, last }
}

export function createSankeyChart(options: Options) {
  let opts = { ...options, stops: options.stops ?? [], flows: options.flows ?? [] }
  let plan = layoutSankey(opts.stops, opts.flows)
  let active = '', shown = false, root: HTMLElement | undefined
  let geo: number[] = []
  const stopsOn: (() => void)[] = []
  const goal = () => [...opts.stops.flatMap((s) => { const p = plan.at.get(s.id)!; return [p.y, p.h] }), ...plan.links.flatMap((l) => [l.y0, l.y1, l.h])]
  /** Everything upstream and downstream of a stop, or of one flow. */
  const reach = () => {
    const lit = new Set<string>(), flows = new Set<number>()
    if (!active) return { lit, flows }
    if (active.startsWith('flow-')) { const l = plan.links[Number(active.slice(5))]; if (l) { flows.add(l.i); lit.add(l.f.from); lit.add(l.f.to) } return { lit, flows } }
    const walk = (id: string, up: boolean) => { lit.add(id); for (const l of plan.links) if ((up ? l.f.to : l.f.from) === id && !flows.has(l.i)) { flows.add(l.i); walk(up ? l.f.from : l.f.to, up) } }
    walk(active, true)
    walk(active, false)
    return { lit, flows }
  }
  const build = () => {
    const fmt = formatter(opts.format), g = geo.length === opts.stops.length * 2 + plan.links.length * 3 ? geo : goal().map((v, i) => (shown || i < opts.stops.length * 2 ? v : i % 3 === (opts.stops.length * 2 + 2) % 3 ? 0 : v))
    const x = (c: number) => (c / plan.last) * (W - BAR), n = opts.stops.length, { lit, flows } = reach()
    const color = (id: string) => { const i = opts.stops.findIndex((s) => s.id === id); return seriesColor(i, opts.stops[i]?.color) }
    const name = (id: string) => opts.stops.find((s) => s.id === id)?.label ?? id
    const links = plan.links.map((l) => {
      const [y0, y1, h] = [g[n * 2 + l.i * 3], g[n * 2 + l.i * 3 + 1], g[n * 2 + l.i * 3 + 2]], a = x(plan.at.get(l.f.from)!.col) + BAR, b = x(plan.at.get(l.f.to)!.col), m = (a + b) / 2
      return { id: `flow-${l.i}`, d: `M${a} ${y0.toFixed(1)}C${m} ${y0.toFixed(1)} ${m} ${y1.toFixed(1)} ${b} ${y1.toFixed(1)}`, w: String(Math.max(0.5, h).toFixed(1)), color: color(l.f.from), lit: flows.has(l.i), dim: !!active && !flows.has(l.i), late: `${plan.at.get(l.f.from)!.col * 260}ms` }
    })
    const stops = opts.stops.filter((s) => plan.at.get(s.id)!.value > 0).map((s) => {
      const p = plan.at.get(s.id)!, i = opts.stops.indexOf(s), y = g[i * 2], h = g[i * 2 + 1], end = p.col === plan.last
      const ins = plan.links.filter((l) => l.f.to === s.id).map((l) => `${fmt(l.f.value)} from ${name(l.f.from)}`), outs = plan.links.filter((l) => l.f.from === s.id).map((l) => `${fmt(l.f.value)} to ${name(l.f.to)}`)
      return { id: s.id, label: s.label, value: fmt(p.value), x: `${(x(p.col) / W) * 100}%`, y: `${((y / H) * 100).toFixed(2)}%`, h: `${((h / H) * 100).toFixed(2)}%`, color: color(s.id), end, lit: lit.has(s.id), dim: !!active && !lit.has(s.id), aria: `${s.label}, ${fmt(p.value)}${ins.length ? `: ${ins.join(', ')}` : ''}${outs.length ? `: ${outs.join(', ')}` : ''}` }
    })
    const l = active.startsWith('flow-') ? plan.links[Number(active.slice(5))] : undefined, whole = [...plan.at.values()].filter((p) => !p.in).reduce((s, p) => s + p.out, 0) || 1
    const tip = l ? { title: `${name(l.f.from)} → ${name(l.f.to)}`, value: fmt(l.f.value), share: `${Math.round((l.f.value / whole) * 1000) / 10}% of everything`, x: `${((x(plan.at.get(l.f.from)!.col) + BAR + x(plan.at.get(l.f.to)!.col)) / 2 / W) * 100}%`, y: `${((l.y0 + l.y1) / 2 / H) * 100}%`, color: color(l.f.from) } : null
    return { links, stops, tip, shown, busy: !!active, summary: `${opts.label ?? 'Flows'}: ${plan.links.map((k) => `${name(k.f.from)} to ${name(k.f.to)} ${fmt(k.f.value)}`).join(', ')}` }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const tw = tweener((v) => { geo = v; refresh() }, 900)
  const morph = () => {
    const was = plan
    plan = layoutSankey(opts.stops, opts.flows)
    active = ''
    if (shown && root) tw.to(goal(), was.links.length === plan.links.length ? {} : { from: goal().map((v, i) => (i < opts.stops.length * 2 ? (geo[i] ?? v) : (i - opts.stops.length * 2) % 3 === 2 ? 0 : v)) })
    else { geo = []; refresh() }
  }
  const api = {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      stopsOn.push(whenVisible(el, () => { shown = true; const g = goal(), n = opts.stops.length * 2; tw.to(g, { from: g.map((v, i) => (i >= n && (i - n) % 3 === 2 ? 0 : v)) }) }))
    },
    /** Light a stop and what runs through it: pass its id, or "" to clear. */
    highlight(id: string) { if (id !== active) { active = id; refresh() } },
    pick(id: string) { const stop = opts.stops.find((x) => x.id === id); if (stop) opts.onPick?.({ stop }) },
    setOptions(next: Partial<Options>) { opts = { ...opts, onPick: next.onPick ?? opts.onPick } },
    setStops(stops: SankeyStop[]) { opts = { ...opts, stops: stops ?? [] }; morph() },
    setFlows(flows: SankeyFlow[]) { opts = { ...opts, flows: flows ?? [] }; morph() },
    setLabel(label?: string) { opts = { ...opts, label }; refresh() },
    setFormat(format?: Intl.NumberFormatOptions) { opts = { ...opts, format }; refresh() },
    destroy() { tw.stop(); stopsOn.splice(0).forEach((f) => f()) },
  }
  return api
}
