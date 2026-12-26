// Seat picker: a room drawn from a few lines of text. Seats show their price as you point, the best
// ones left can be found for you, and the total follows.
import { define } from '../define'
import { clamp } from '../physics'
import { seriesColor } from '../components/chart-kit'

/** One row, front to back: a letter for each seat’s kind, `_` for an aisle. */
export type SeatRow = { label: string; seats: string }
export type SeatKind = { id: string; label: string; price: number; color?: string }
export type SeatPick = { seats: string[]; total: number }
type Options = {
  heading?: string; subheading?: string; rows: SeatRow[]; kinds: SeatKind[]; taken?: string[]; picked?: string[]; max?: number; curve?: number; currency?: string
  stage?: string; bestLabel?: string; emptyLabel?: string; takenLabel?: string; totalLabel?: string; cta?: string; onChange?: (e: SeatPick) => void; onBook?: (e: SeatPick) => void
}
type Seat = { id: string; row: string; n: number; col: number; r: number; kind: SeatKind | undefined; x: number; y: number; turn: number; taken: boolean }

/** Every seat with its place, in percent of the room’s width. */
export function layoutSeats(rows: SeatRow[], kinds: SeatKind[], taken: string[] = [], curve = 0.5) {
  const cols = Math.max(1, ...rows.map((r) => r.seats.length)), cell = 100 / cols, gone = new Set(taken), seats: Seat[] = []
  const lift = (x: number) => curve * cell * 2.4 * ((x - 50) / 50) ** 2
  rows.forEach((row, r) => {
    let n = 0
    const from = (cols - row.seats.length) / 2
    ;[...row.seats].forEach((c, i) => {
      if (c === '_' || c === ' ') return
      const id = `${row.label}${++n}`, x = (from + i + 0.5) * cell
      // The ends of a row come forward, toward the stage, and turn to face it.
      seats.push({ id, row: row.label, n, col: from + i, r, kind: kinds.find((k) => k.id === c), x, y: cell * 0.5 + curve * cell * 2.4 + r * cell * 1.16 - lift(x), turn: (Math.atan((curve * cell * 4.8 * (x - 50)) / 2500) * -180) / Math.PI, taken: gone.has(id) })
    })
  })
  return { seats, cell, height: curve * cell * 2.4 + rows.length * cell * 1.16 }
}
/** `count` free seats side by side: as near the middle, two thirds back, as there are. */
export function bestSeats(seats: Seat[], count: number) {
  const back = Math.max(...seats.map((s) => s.r), 0) * 0.62, free = seats.filter((s) => !s.taken)
  let best: string[] = [], score = Infinity
  for (const s of free) {
    const run = Array.from({ length: count }, (_, i) => free.find((o) => o.r === s.r && o.col === s.col + i))
    if (run.some((o) => !o)) continue
    const x = run.reduce((a, o) => a + o!.x, 0) / count, d = Math.hypot((x - 50) / 9, s.r - back)
    if (d < score) { score = d; best = run.map((o) => o!.id) }
  }
  return best
}

export function createSeatPicker(options: Options) {
  let format = { key: '', value: {} as Intl.NumberFormatOptions }, room = layoutSeats([], []), key: unknown[] = []
  const draw = (p: Options) => { const k = [p.rows, p.kinds, p.taken, p.curve]; if (k.some((x, i) => x !== key[i])) { key = k; room = layoutSeats(p.rows ?? [], p.kinds ?? [], p.taken ?? [], p.curve ?? 0.5) } return room }
  // What is picked: ours after a press, the app’s when it hands over another list.
  let own: string[] = [], given: string[] | undefined
  return define(options, {
    props: ['heading', 'subheading', 'rows', 'kinds', 'taken', 'picked', 'max', 'curve', 'currency', 'stage', 'bestLabel', 'emptyLabel', 'takenLabel', 'totalLabel', 'cta'],
    defaults: { currency: 'USD', max: 6, curve: 0.5, stage: 'Stage', bestLabel: 'Best seats for', emptyLabel: 'Pick a seat, or let us find the best ones left.', takenLabel: 'Taken', totalLabel: 'Total', cta: 'Book' },
    local: { tip: '', at: '', found: false, full: 0 },
    reveal: 0.15,
    view: (p, l) => {
      if (p.picked && p.picked !== given) own = given = p.picked
      const { seats, cell, height } = draw(p), cur = p.currency ?? 'USD', whole = (p.kinds ?? []).every((k) => Number.isInteger(k.price))
      if (format.key !== cur + whole) format = { key: cur + whole, value: { style: 'currency', currency: cur, minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 } }
      const money = new Intl.NumberFormat(undefined, format.value), color = (k?: SeatKind) => (k ? (k.color ?? seriesColor((p.kinds ?? []).indexOf(k))) : 'var(--ui-muted-foreground)')
      const by = new Map(seats.map((s) => [s.id, s])), picked = own.filter((id) => by.has(id)), tip = by.get(l.tip), stop = l.at && by.has(l.at) ? l.at : (picked[0] ?? seats.find((s) => !s.taken)?.id)
      const total = picked.reduce((a, id) => a + (by.get(id)!.kind?.price ?? 0), 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', stage: p.stage ?? '', bestLabel: p.bestLabel ?? '', emptyLabel: p.emptyLabel ?? '', totalLabel: p.totalLabel ?? '', takenLabel: p.takenLabel ?? '',
        ratio: `100 / ${height.toFixed(2)}`, cell: `${cell.toFixed(3)}cqi`, shake: l.full,
        seats: seats.map((s) => { const i = picked.indexOf(s.id); return { id: s.id, x: `${s.x.toFixed(2)}%`, y: `${((s.y / height) * 100).toFixed(2)}%`, turn: `${s.turn.toFixed(1)}deg`, color: color(s.kind), taken: s.taken, on: i >= 0, tab: s.id === stop ? 0 : -1, late: `${l.found ? Math.max(0, i) * 70 : 0}ms`, aria: `Row ${s.row}, seat ${s.n}, ${s.kind?.label ?? ''}, ${s.taken ? (p.takenLabel ?? 'taken').toLowerCase() : money.format(s.kind?.price ?? 0)}` } }),
        rows: (p.rows ?? []).map((r) => { const s = seats.find((x) => x.row === r.label); return { id: r.label, y: `${(((s?.y ?? 0) / height) * 100).toFixed(2)}%` } }),
        kinds: (p.kinds ?? []).map((k) => ({ id: k.id, label: k.label, price: money.format(k.price), color: color(k) })),
        tip: tip ? { id: tip.id, seat: `Row ${tip.row}, seat ${tip.n}`, kind: tip.kind?.label ?? '', price: money.format(tip.kind?.price ?? 0), x: `${tip.x.toFixed(2)}%`, y: `${((tip.y / height) * 100).toFixed(2)}%`, color: color(tip.kind) } : null,
        counts: Array.from({ length: Math.min(4, p.max ?? 6) }, (_, i) => ({ n: i + 1 })),
        chosen: picked.map((id) => { const s = by.get(id)!; return { id, label: `Row ${s.row}, seat ${s.n}`, price: money.format(s.kind?.price ?? 0), color: color(s.kind), drop: `Give back row ${s.row}, seat ${s.n}` } }),
        none: !picked.length, total, format: format.value, cta: p.cta ?? '', said: picked.length ? `${picked.length} ${picked.length === 1 ? 'seat' : 'seats'}, ${money.format(total)}` : '',
      }
    },
    actions: (ctx) => {
      const seats = () => draw(ctx.props()).seats
      const now = (): SeatPick => { const by = new Map(seats().map((s) => [s.id, s])), list = own; return { seats: list, total: list.reduce((a, id) => a + (by.get(id)?.kind?.price ?? 0), 0) } }
      return {
        /** Take a seat, or give it back. */
        pick(id: string) {
          const s = seats().find((x) => x.id === id), l = ctx.local()
          if (!s || s.taken) return
          const has = own.includes(id)
          if (!has && own.length >= (ctx.props().max ?? 6)) { ctx.update({ full: l.full + 1 }); return }
          own = has ? own.filter((x) => x !== id) : [...own, id]
          ctx.update({ at: id, found: false })
          ctx.emit('change', now())
        },
        /** The best seats left, side by side: pass how many. */
        best(count: number) { const list = bestSeats(seats(), clamp(Math.round(count), 1, ctx.props().max ?? 6)); if (!list.length) return; own = list; ctx.update({ at: list[0], found: true, tip: '' }); ctx.emit('change', now()) },
        book() { if (own.length) ctx.emit('book', now()) },
      }
    },
    mount: (el, ctx) => {
      if (!el) return
      const seat = (e: Event) => (e.target as Element).closest?.<HTMLElement>('[data-slot="seat-picker-seat"]')
      const over = (e: Event) => { const id = seat(e)?.dataset.id ?? ''; if (id !== ctx.local().tip) ctx.update({ tip: id }) }
      const out = () => { if (ctx.local().tip) ctx.update({ tip: '' }) }
      const key = (e: KeyboardEvent) => {
        const id = seat(e)?.dataset.id, dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
        if (!id || !dir) return
        e.preventDefault()
        const all = draw(ctx.props()).seats, s = all.find((x) => x.id === id)!
        const to = all.filter((x) => !x.taken && (dir[0] ? x.r === s.r && Math.sign(x.col - s.col) === dir[0] : Math.sign(x.r - s.r) === dir[1])).sort((a, b) => (dir[0] ? Math.abs(a.col - s.col) - Math.abs(b.col - s.col) : Math.abs(a.r - s.r) - Math.abs(b.r - s.r) || Math.abs(a.x - s.x) - Math.abs(b.x - s.x)))[0]
        if (!to) return
        ctx.update({ at: to.id })
        el.querySelector<HTMLElement>(`[data-slot="seat-picker-seat"][data-id="${CSS.escape(to.id)}"]`)?.focus()
      }
      const on: [string, (e: never) => void][] = [['pointerover', over], ['focusin', over], ['pointerleave', out], ['focusout', out], ['keydown', key]]
      for (const [k, f] of on) el.addEventListener(k, f as EventListener)
      return () => { for (const [k, f] of on) el.removeEventListener(k, f as EventListener) }
    },
  })
}
