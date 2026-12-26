// Event calendar: a month, a week or a day of events you can move, stretch and draw with the
// pointer or the arrow keys. All events live in one layer over the grid, so an event keeps its
// element (and glides) when it changes day or the view changes.
import { define, type Ctx } from '../define'
import { clamp } from '../physics'

export type CalendarView = 'day' | 'week' | 'month'
/** Times are written as they read on the wall: "2027-03-09T10:00", or "2027-03-09" for a whole day. */
export type CalendarItem = { id: string; title: string; start: string; end: string; color?: string; place?: string; fixed?: boolean }
export type CalendarChange = 'move' | 'resize' | 'create' | 'rename' | 'remove'
type Options = {
  items: CalendarItem[]; period?: CalendarView; date?: string; now?: string; from?: number; to?: number; step?: number; weekStart?: number
  onItemsChange?: (e: { items: CalendarItem[]; item: CalendarItem; change: CalendarChange }) => void
  onPick?: (e: { item: CalendarItem }) => void
  onPeriodChange?: (e: { period: CalendarView; date: string }) => void
}

const DAY = 1440
const two = (n: number) => String(n).padStart(2, '0')
const dayOf = (s: string) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5
const minOf = (s: string) => (s.length > 10 ? +s.slice(11, 13) * 60 + +s.slice(14, 16) : 0)
const dateAt = (day: number) => new Date(day * 864e5)
const isoDay = (day: number) => dateAt(day).toISOString().slice(0, 10)
const abs = (s: string) => dayOf(s) * DAY + minOf(s)
const iso = (t: number) => `${isoDay(Math.floor(t / DAY))}T${two(Math.floor((((t % DAY) + DAY) % DAY) / 60))}:${two(t % 60)}`
const clock = (m: number) => `${two(Math.floor(m / 60) % 24)}:${two(m % 60)}`
const whole = (e: CalendarItem) => e.start.length < 11
const say = (day: number, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(dateAt(day))
const HEAD = 30, ROW = 24 // a month cell's date line, and one event under it, in pixels

type Drag = { id: string; mode: 'move' | 'start' | 'end'; from: CalendarItem; day: number; min: number; moved: boolean; fresh: boolean }
type Local = { list: CalendarItem[]; view: CalendarView; day: number; now: string; slots: number; drag: Drag | null; picked: string; naming: string; said: string }

export function createEventCalendar(options: Options) {
  let count = 0
  let hold!: Ctx<Options, Local>
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${two(d.getHours())}:${two(d.getMinutes())}` }
  const hours = (p: Options) => ({ from: p.from ?? 0, to: p.to ?? 24 })
  /** The first day shown and how many. */
  const span = (p: Options, l: Local) => {
    const ws = p.weekStart ?? 1
    const back = (d: number) => d - ((dateAt(d).getUTCDay() - ws + 7) % 7)
    if (l.view === 'day') return { first: l.day, days: 1, weeks: 1 }
    if (l.view === 'week') return { first: back(l.day), days: 7, weeks: 1 }
    const d = dateAt(l.day)
    const first = back(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) / 864e5)
    const last = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0) / 864e5
    const weeks = Math.ceil((last - first + 1) / 7)
    return { first, days: weeks * 7, weeks }
  }
  const ends = (e: CalendarItem) => {
    const a = abs(e.start)
    // A whole-day event ends on the day it names; a timed one lasts at least a quarter of an hour.
    return whole(e) ? { a, b: Math.max(a, abs(e.end)) + DAY } : { a, b: Math.max(a + 15, abs(e.end)) }
  }
  const view = (p: Options, l: Local) => {
    const { first, days, weeks } = span(p, l)
    const { from, to } = hours(p)
    const month = l.view === 'month'
    const nowDay = l.now ? dayOf(l.now) : -1
    const thisMonth = dateAt(l.day).getUTCMonth()
    const boxes: { key: string; id: string; title: string; time: string; place: string; color: string | undefined; x: string; y: string; w: string; h: string; z: number; whole: boolean; small: boolean; dragging: boolean; picked: boolean; naming: boolean; aria: string; first: boolean; last: boolean; fixed: boolean }[] = []
    const strips: { key: string; id: string; title: string; color: string | undefined; x: string; w: string; row: number; picked: boolean; aria: string }[] = []
    const more: { id: string; day: string; label: string; x: string; y: string; aria: string }[] = []
    const shown = l.list.map((e) => ({ e, ...ends(e) })).filter((o) => o.b > first * DAY && o.a < (first + days) * DAY)
    const describe = (e: CalendarItem) => {
      const { a, b } = ends(e)
      const d = say(Math.floor(a / DAY), { weekday: 'long', day: 'numeric', month: 'long' })
      return whole(e) ? `${e.title}, ${d}${b - a > DAY ? ` to ${say(b / DAY - 1, { weekday: 'long', day: 'numeric', month: 'long' })}` : ', all day'}` : `${e.title}, ${d}, ${clock(a % DAY)} to ${clock(b % DAY)}`
    }
    const box = (o: { e: CalendarItem; a: number; b: number }, key: string, at: { x: string; y: string; w: string; h: string; z: number; small: boolean; first: boolean; last: boolean }) => {
      const e = o.e
      boxes.push({ key, id: e.id, title: e.title || 'New event', time: whole(e) ? '' : month || at.small ? clock(o.a % DAY) : `${clock(o.a % DAY)} – ${clock(o.b % DAY)}`, place: at.small ? '' : (e.place ?? ''), color: e.color, ...at, whole: whole(e), dragging: l.drag?.id === e.id && l.drag.moved, picked: l.picked === e.id, naming: l.naming === e.id && at.first, aria: describe(e), fixed: !!e.fixed })
    }
    const cell = 100 / (days === 1 ? 1 : 7)
    let stripRows = 0
    if (month) {
      for (let w = 0; w < weeks; w++) {
        const a0 = (first + w * 7) * DAY, b0 = a0 + 7 * DAY
        const busy: boolean[][] = Array.from({ length: 7 }, () => [])
        const row = shown.filter((o) => o.b > a0 && o.a < b0).sort((x, y) => Number(y.b - y.a >= DAY) - Number(x.b - x.a >= DAY) || x.a - y.a || y.b - x.b)
        const placed = row.map((o) => {
          const c0 = clamp(Math.floor((o.a - a0) / DAY), 0, 6), c1 = clamp(Math.ceil((o.b - a0) / DAY) - 1, c0, 6)
          let slot = 0
          while (Array.from({ length: c1 - c0 + 1 }, (_, i) => busy[c0 + i][slot]).some(Boolean)) slot++
          for (let c = c0; c <= c1; c++) busy[c][slot] = true
          return { o, c0, c1, slot }
        })
        const room = busy.map((c) => (c.length > l.slots ? l.slots - 1 : l.slots))
        const hidden = Array(7).fill(0) as number[]
        for (const { o, c0, c1, slot } of placed) {
          if (Array.from({ length: c1 - c0 + 1 }, (_, i) => slot >= room[c0 + i]).some(Boolean) && l.drag?.id !== o.e.id) {
            for (let c = c0; c <= c1; c++) hidden[c]++
            continue
          }
          const start = o.a >= a0
          box(o, start ? o.e.id : `${o.e.id}+${w}`, { x: `${c0 * cell}%`, y: `calc(${(w / weeks) * 100}% + ${HEAD + Math.min(slot, l.slots - 1) * ROW}px)`, w: `${(c1 - c0 + 1) * cell}%`, h: `${ROW - 3}px`, z: 1, small: true, first: start, last: o.b <= b0 })
        }
        hidden.forEach((n, c) => {
          if (n) more.push({ id: isoDay(first + w * 7 + c), day: isoDay(first + w * 7 + c), label: `${n} more`, x: `${c * cell}%`, y: `calc(${(w / weeks) * 100}% + ${HEAD + (l.slots - 1) * ROW}px)`, aria: `${n} more on ${say(first + w * 7 + c, { weekday: 'long', day: 'numeric', month: 'long' })}` })
        })
      }
    } else {
      // Whole days sit in a strip above the hours.
      const rows: number[] = []
      for (const o of shown.filter((o) => whole(o.e)).sort((x, y) => x.a - y.a)) {
        const c0 = clamp(o.a / DAY - first, 0, days - 1), c1 = clamp(o.b / DAY - first - 1, c0, days - 1)
        let r = rows.findIndex((end) => end < c0)
        if (r < 0) r = rows.length
        rows[r] = c1
        strips.push({ key: o.e.id, id: o.e.id, title: o.e.title, color: o.e.color, x: `${c0 * cell}%`, w: `${(c1 - c0 + 1) * cell}%`, row: r, picked: l.picked === o.e.id, aria: describe(o.e) })
      }
      stripRows = rows.length
      for (let d = 0; d < days; d++) {
        const a0 = (first + d) * DAY
        const list = shown.filter((o) => !whole(o.e) && o.b > a0 && o.a < a0 + DAY).map((o) => ({ o, s: Math.max(0, o.a - a0), t: Math.min(DAY, o.b - a0), lane: 0, lanes: 1 })).sort((x, y) => x.s - y.s || y.t - x.t)
        // Events that touch in time share the width: each run of overlaps is split into lanes.
        let run: typeof list = [], end = -1
        const close = () => { const n = Math.max(1, ...run.map((r) => r.lane + 1)); run.forEach((r) => { r.lanes = n }); run = [] }
        for (const it of list) {
          if (it.s >= end) { close(); end = -1 }
          const taken = new Set(run.filter((r) => r.t > it.s).map((r) => r.lane))
          while (taken.has(it.lane)) it.lane++
          run.push(it)
          end = Math.max(end, it.t)
        }
        close()
        for (const it of list) {
          const s = Math.max(it.s, from * 60), t = Math.min(it.t, to * 60)
          if (t <= s) continue
          const start = it.o.a >= a0
          // It widens over the lanes beside it that are free for as long as it lasts.
          let wide = 1
          while (it.lane + wide < it.lanes && !list.some((r) => r.lane === it.lane + wide && r.s < it.t && r.t > it.s)) wide++
          box(it.o, start ? it.o.e.id : `${it.o.e.id}+${d}`, { x: `${d * cell + (it.lane / it.lanes) * cell}%`, w: `${(cell / it.lanes) * wide}%`, y: `calc(var(--event-calendar-hour) * ${(s - from * 60) / 60})`, h: `calc(var(--event-calendar-hour) * ${(t - s) / 60})`, z: 1 + it.lane, small: t - s < 45, first: start, last: it.o.b <= a0 + DAY })
        }
      }
    }
    const end = first + days - 1
    const [ma, mb] = [say(first, { month: 'short' }), say(end, { month: 'short' })]
    return {
      view: l.view as string,
      views: [{ id: 'day', label: 'Day' }, { id: 'week', label: 'Week' }, { id: 'month', label: 'Month' }],
      title: month ? say(l.day, { month: 'long', year: 'numeric' }) : days === 1 ? say(first, { weekday: 'long', day: 'numeric', month: 'long' }) : ma === mb ? `${say(first, { day: 'numeric' })} – ${say(end, { day: 'numeric', month: 'long', year: 'numeric' })}` : `${say(first, { day: 'numeric', month: 'short' })} – ${say(end, { day: 'numeric', month: 'short', year: 'numeric' })}`,
      unit: l.view as string,
      heads: Array.from({ length: Math.min(7, days) }, (_, i) => ({ id: month ? `w${i}` : isoDay(first + i), name: say(first + i, { weekday: 'short' }), num: month ? '' : say(first + i, { day: 'numeric' }), today: !month && first + i === nowDay, aria: say(first + i, { weekday: 'long', day: 'numeric', month: 'long' }) })),
      cells: Array.from({ length: days }, (_, i) => ({ id: isoDay(first + i), num: month ? say(first + i, { day: 'numeric' }) : '', today: first + i === nowDay, off: month && dateAt(first + i).getUTCMonth() !== thisMonth, rest: [0, 6].includes(dateAt(first + i).getUTCDay()), aria: say(first + i, { weekday: 'long', day: 'numeric', month: 'long' }) })),
      hours: month ? [] : Array.from({ length: to - from }, (_, i) => ({ id: from + i, label: i ? `${two(from + i)}:00` : '' })),
      month,
      timed: !month,
      cols: String(days === 1 ? 1 : 7),
      weeks: String(weeks),
      span: String(to - from),
      boxes, strips, more,
      strip: stripRows > 0,
      stripRows: String(stripRows),
      line: !month && nowDay >= first && nowDay <= end && minOf(l.now) >= from * 60 && minOf(l.now) < to * 60 ? { x: `${(nowDay - first) * cell}%`, w: `${cell}%`, y: `calc(var(--event-calendar-hour) * ${minOf(l.now) / 60 - from})`, label: clock(minOf(l.now)) } : null,
      dragging: !!l.drag?.moved,
      said: l.said,
    }
  }
  const start: Local = { list: options.items ?? [], view: options.period ?? 'week', day: dayOf(options.date ?? options.now ?? today()), now: options.now ?? '', slots: 3, drag: null, picked: '', naming: '', said: '' }
  const c = define(options, {
    props: ['items', 'period', 'date', 'now', 'from', 'to', 'step', 'weekStart'],
    local: start,
    view,
    actions: (ctx) => {
      hold = ctx
      const find = (id: string) => ctx.local().list.find((e) => e.id === id)
      const put = (item: CalendarItem, change: CalendarChange, extra: Partial<Local> = {}) => {
        const l = ctx.local()
        const list = change === 'remove' ? l.list.filter((e) => e.id !== item.id) : l.list.some((e) => e.id === item.id) ? l.list.map((e) => (e.id === item.id ? item : e)) : [...l.list, item]
        ctx.update({ list, ...extra })
        ctx.emit('itemsChange', { items: list, item, change })
      }
      const tell = () => ctx.emit('periodChange', { period: ctx.local().view, date: isoDay(ctx.local().day) })
      return {
        /** Forward or back by what is shown; 0 goes to today. */
        go(by: number) {
          const l = ctx.local()
          let day = l.day
          if (!by) day = dayOf(l.now || today())
          else if (l.view === 'month') { const d = dateAt(day); day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by, 1) / 864e5 }
          else day += by * (l.view === 'week' ? 7 : 1)
          ctx.update({ day })
          tell()
        },
        show(next: CalendarView) { if (next !== ctx.local().view) { ctx.update({ view: next, naming: '' }); tell() } },
        openDay(date: string) { ctx.update({ day: dayOf(date), view: 'day' }); tell() },
        pick(id: string) { const item = find(id); if (item) { ctx.update({ picked: id }); ctx.emit('pick', { item }) } },
        /** Add an event: title, start and end. */
        add(title: string, from: string, to: string) { put({ id: `new-${++count}-${from}`, title, start: from, end: to }, 'create') },
        /** Move an event so that it starts at another time; it keeps its length. */
        moveTo(id: string, to: string) {
          const e = find(id)
          if (!e || e.fixed) return
          const { a, b } = ends(e), d = abs(to) - a
          put(whole(e) ? { ...e, start: isoDay((a + d) / DAY), end: isoDay((b + d) / DAY - 1) } : { ...e, start: iso(a + d), end: iso(b + d) }, 'move')
        },
        rename(id: string, title: string) {
          const e = find(id)
          if (!e) return
          if (title.trim() && title !== e.title) put({ ...e, title: title.trim() }, 'rename', { naming: '' })
          else ctx.update({ naming: '' })
        },
        remove(id: string) { const e = find(id); if (e && !e.fixed) put(e, 'remove', { picked: '', naming: '', said: `${e.title} removed` }) },
      }
    },
    mount(el, ctx, actions) {
      if (!el) return
      const p = ctx.props
      const step = () => p().step ?? 15
      const grid = () => el.querySelector<HTMLElement>('[data-slot="event-calendar-sheet"]')!
      const scroller = () => el.querySelector<HTMLElement>('[data-slot="event-calendar-body"]')!
      if (!p().now) ctx.update({ now: today() })
      const beat = p().now ? 0 : window.setInterval(() => ctx.update({ now: today() }), 30_000)
      const measure = () => {
        const l = ctx.local()
        if (l.view !== 'month') return
        const slots = Math.max(1, Math.floor((grid().clientHeight / span(p(), l).weeks - HEAD - 2) / ROW))
        if (slots !== l.slots) ctx.update({ slots })
      }
      const ro = new ResizeObserver(measure)
      ro.observe(scroller())
      // Open the hours on the working day, or on whatever comes first.
      const { from } = hours(p())
      const firstAt = Math.min(9 * 60, ...ctx.local().list.filter((e) => !whole(e)).map((e) => minOf(e.start)))
      scroller().scrollTop = (scroller().scrollHeight / Math.max(1, hours(p()).to - from)) * Math.max(0, firstAt / 60 - from - 0.5)
      // Where a point is: the day, and the minute of it.
      const at = (x: number, y: number) => {
        const r = grid().getBoundingClientRect(), l = ctx.local(), { first, days, weeks } = span(p(), l), h = hours(p())
        const col = clamp(Math.floor(((x - r.left) / r.width) * (days === 1 ? 1 : 7)), 0, days === 1 ? 0 : 6)
        const fy = clamp((y - r.top) / r.height, 0, 0.9999)
        return l.view === 'month' ? { day: first + Math.floor(fy * weeks) * 7 + col, min: 0 } : { day: first + col, min: (h.from + fy * (h.to - h.from)) * 60 }
      }
      const snap = (m: number) => Math.round(m / step()) * step()
      const press = (id: string) => el.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"] [data-slot="event-calendar-press"]`)
      let edge = 0, point = { x: 0, y: 0, id: 0, x0: 0, y0: 0 }
      const follow = () => {
        const l = ctx.local(), d = l.drag
        if (!d) return
        const { day, min } = at(point.x, point.y), e = d.from, { a, b } = ends(e)
        let next: CalendarItem
        if (d.mode === 'move') {
          const by = (day - d.day) * DAY + (l.view === 'month' || whole(e) ? 0 : snap(min - d.min))
          next = whole(e) ? { ...e, start: isoDay((a + by) / DAY), end: isoDay((b + by) / DAY - 1) } : { ...e, start: iso(a + by), end: iso(b + by) }
          // A move stays inside the hours of its day.
          if (!whole(e) && l.view !== 'month') {
            const h = hours(p()), len = b - a, top = day * DAY + clamp((a + by) - day * DAY, h.from * 60, Math.max(h.from * 60, h.to * 60 - len))
            next = { ...e, start: iso(top), end: iso(top + len) }
          }
        } else if (d.fresh) {
          // Drawing a new one: it stretches both ways from where the pointer went down.
          const p0 = d.day * DAY + d.min, q = d.day * DAY + clamp(snap(min), 0, DAY)
          next = { ...e, start: iso(Math.min(p0, q)), end: iso(Math.max(p0, q) === Math.min(p0, q) ? p0 + step() : Math.max(p0, q)) }
        } else {
          const t = (d.mode === 'end' ? Math.floor((b - 1) / DAY) : Math.floor(a / DAY)) * DAY + clamp(snap(min), 0, DAY)
          next = d.mode === 'end' ? { ...e, end: iso(Math.max(a + step(), t)) } : { ...e, start: iso(Math.min(b - step(), t)) }
        }
        const now = l.list.find((x) => x.id === d.id)
        if (now?.start === next.start && now.end === next.end && d.moved) return
        ctx.update({ list: l.list.map((x) => (x.id === d.id ? next : x)), drag: { ...d, moved: true } })
      }
      const roll = () => {
        edge = 0
        if (!ctx.local().drag) return
        const s = scroller(), r = s.getBoundingClientRect(), by = point.y < r.top + 28 ? -9 : point.y > r.bottom - 28 ? 9 : 0
        if (by && ctx.local().view !== 'month' && ctx.local().drag!.moved) { const was = s.scrollTop; s.scrollTop += by; if (s.scrollTop !== was) follow() }
        edge = requestAnimationFrame(roll)
      }
      const begin = (d: Drag, e: PointerEvent) => {
        point = { x: e.clientX, y: e.clientY, id: e.pointerId, x0: e.clientX, y0: e.clientY }
        el.setPointerCapture(e.pointerId)
        ctx.update({ drag: d })
        edge ||= requestAnimationFrame(roll)
      }
      const onDown = (e: PointerEvent) => {
        const t = e.target as Element
        if (e.button || t.closest('input')) return
        const box = t.closest<HTMLElement>('[data-slot="event-calendar-event"]')
        const l = ctx.local()
        const w = at(e.clientX, e.clientY)
        if (box) {
          const from = l.list.find((x) => x.id === box.dataset.id)
          // On a touch screen a finger scrolls; an event moves once it has been picked.
          if (!from || from.fixed || (e.pointerType === 'touch' && l.picked !== from.id)) return
          const mode = t.closest<HTMLElement>('[data-edge]')?.dataset.edge as 'start' | 'end' | undefined
          begin({ id: from.id, mode: mode ?? 'move', from, day: w.day, min: w.min, moved: false, fresh: false }, e)
        } else if (t.closest('[data-slot="event-calendar-sheet"]') && !t.closest('button') && e.pointerType !== 'touch' && l.view !== 'month') {
          e.preventDefault()
          ;(document.activeElement as HTMLElement | null)?.blur?.()
          const min = Math.floor(w.min / step()) * step(), at0 = w.day * DAY + min
          begin({ id: `new-${++count}-${at0}`, mode: 'end', from: { id: `new-${count}-${at0}`, title: '', start: iso(at0), end: iso(at0 + step()) }, day: w.day, min, moved: false, fresh: true }, e)
        }
      }
      const onMove = (e: PointerEvent) => {
        const d = ctx.local().drag
        if (!d || e.pointerId !== point.id) return
        point.x = e.clientX
        point.y = e.clientY
        if (!d.moved) {
          if (Math.hypot(point.x - point.x0, point.y - point.y0) < 4) return
          if (d.fresh) ctx.update({ list: [...ctx.local().list, d.from], picked: d.id })
        }
        follow()
      }
      let justDragged = false
      const onUp = (e: PointerEvent) => {
        const d = ctx.local().drag
        if (!d || e.pointerId !== point.id) return
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
        const l = ctx.local(), item = l.list.find((x) => x.id === d.id)
        justDragged = d.moved
        setTimeout(() => { justDragged = false })
        if (!d.moved || !item) { ctx.update({ drag: null }); if (!d.fresh && e.type === 'pointerup') { actions.pick(d.id); press(d.id)?.focus({ preventScroll: true }) } return }
        if (e.type === 'pointercancel') { ctx.update({ drag: null, list: d.fresh ? l.list.filter((x) => x.id !== d.id) : l.list.map((x) => (x.id === d.id ? d.from : x)) }); return }
        ctx.update({ drag: null, picked: d.id, naming: d.fresh ? d.id : '', said: '' })
        ctx.emit('itemsChange', { items: l.list, item, change: d.fresh ? 'create' : d.mode === 'move' ? 'move' : 'resize' })
        if (d.fresh) nameIt()
      }
      const nameIt = () => requestAnimationFrame(() => { const f = el.querySelector<HTMLInputElement>('[data-slot="event-calendar-name"]'); if (f) { f.value = ctx.local().list.find((x) => x.id === ctx.local().naming)?.title ?? ''; f.focus(); f.select() } })
      const onDouble = (e: MouseEvent) => {
        const t = e.target as Element, box = t.closest<HTMLElement>('[data-slot="event-calendar-event"]')
        if (box) { ctx.update({ naming: box.dataset.id!, picked: box.dataset.id! }); nameIt(); return }
        if (!t.closest('[data-slot="event-calendar-sheet"]') || t.closest('button')) return
        const w = at(e.clientX, e.clientY), month = ctx.local().view === 'month', at0 = w.day * DAY + (month ? 9 * 60 : Math.floor(w.min / 30) * 30)
        const item = { id: `new-${++count}-${at0}`, title: '', start: iso(at0), end: iso(at0 + 60) }
        const list = [...ctx.local().list, item]
        ctx.update({ list, picked: item.id, naming: item.id })
        ctx.emit('itemsChange', { items: list, item, change: 'create' })
        nameIt()
      }
      const onClick = (e: MouseEvent) => {
        const id = (e.target as Element).closest<HTMLElement>('[data-slot="event-calendar-press"]')?.closest<HTMLElement>('[data-id]')?.dataset.id
        // The pointer has already picked it on the way up; this is Enter, Space or a tap.
        if (id && !justDragged && (e.detail === 0 || ctx.local().picked !== id)) actions.pick(id)
      }
      const onKey = (e: KeyboardEvent) => {
        const t = e.target as HTMLElement, l = ctx.local()
        if (t.dataset.slot === 'event-calendar-name') {
          const id = l.naming
          if (e.key === 'Enter' || e.key === 'Escape') {
            e.preventDefault()
            e.stopPropagation()
            const title = (t as HTMLInputElement).value
            actions.rename(id, e.key === 'Enter' ? title || 'New event' : l.list.find((x) => x.id === id)?.title || 'New event')
            requestAnimationFrame(() => press(id)?.focus())
          }
          return
        }
        if (e.key === 'Escape' && l.drag) { const d = l.drag; ctx.update({ drag: null, list: d.fresh ? l.list.filter((x) => x.id !== d.id) : l.list.map((x) => (x.id === d.id ? d.from : x)) }); return }
        const id = t.closest<HTMLElement>('[data-slot="event-calendar-event"]')?.dataset.id, item = l.list.find((x) => x.id === id)
        if (!item || item.fixed) return
        if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); actions.remove(item.id); return }
        if (e.key === 'F2') { e.preventDefault(); ctx.update({ naming: item.id }); nameIt(); return }
        const month = l.view === 'month', by = ({ ArrowLeft: -DAY, ArrowRight: DAY, ArrowUp: month ? -7 * DAY : -step(), ArrowDown: month ? 7 * DAY : step() } as Record<string, number>)[e.key]
        if (!by) return
        e.preventDefault()
        const { a, b } = ends(item)
        let next: CalendarItem
        if (e.shiftKey) {
          if (whole(item)) next = Math.abs(by) === DAY ? { ...item, end: isoDay(Math.max(a / DAY, b / DAY - 1 + by / DAY)) } : item
          else next = Math.abs(by) < DAY ? { ...item, end: iso(Math.max(a + step(), b + by)) } : item
        } else next = whole(item) ? (Math.abs(by) < DAY ? item : { ...item, start: isoDay((a + by) / DAY), end: isoDay((b + by) / DAY - 1) }) : { ...item, start: iso(a + by), end: iso(b + by) }
        if (next === item) return
        const list = l.list.map((x) => (x.id === item.id ? next : x))
        const day = Math.floor(ends(next).a / DAY), s = span(p(), l)
        ctx.update({ list, picked: item.id, ...(day < s.first || day >= s.first + s.days ? { day } : {}) })
        ctx.update({ said: view(p(), ctx.local()).boxes.find((x) => x.id === item.id)?.aria ?? '' })
        ctx.emit('itemsChange', { items: list, item: next, change: e.shiftKey ? 'resize' : 'move' })
        // It may have changed week: the element is new, the focus is the same.
        requestAnimationFrame(() => { const f = press(item.id); if (f && document.activeElement !== f) f.focus({ preventScroll: true }); f?.scrollIntoView({ block: 'nearest' }) })
      }
      const onBlur = (e: FocusEvent) => { const t = e.target as HTMLInputElement; if (t.dataset?.slot === 'event-calendar-name' && ctx.local().naming) actions.rename(ctx.local().naming, t.value || 'New event') }
      const on: [string, (e: never) => void][] = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onUp], ['dblclick', onDouble], ['click', onClick], ['keydown', onKey], ['focusout', onBlur]]
      for (const [k, f] of on) el.addEventListener(k, f as EventListener)
      return () => { clearInterval(beat); cancelAnimationFrame(edge); ro.disconnect(); for (const [k, f] of on) el.removeEventListener(k, f as EventListener) }
    },
  })
  return {
    ...c,
    // A parent that hands our own list back changes nothing.
    setItems(items: CalendarItem[]) { c.setOptions({ items }); if (items !== local().list && !local().drag) set({ list: items ?? [] }) },
    setPeriod(v: CalendarView | undefined) { c.setOptions({ period: v }); if (v && v !== local().view) set({ view: v }) },
    setDate(d: string | undefined) { c.setOptions({ date: d }); if (d && dayOf(d) !== local().day) set({ day: dayOf(d) }) },
    setNow(n: string | undefined) { c.setOptions({ now: n }); if (n) set({ now: n }) },
  }
  function local() { return hold.local() }
  function set(next: Partial<Local>) { hold.update(next) }
}
