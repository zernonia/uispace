// Gantt chart: a plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to
// stretch it, and whatever waits for it moves along. Pull the dot at a bar's end onto another bar to
// tie them. The arrow keys do the same.
import { define, type Ctx } from '../define'
import { clamp } from '../physics'
import { tweener } from './chart-kit'

export type GanttScale = 'day' | 'week' | 'month'
/** Days as "2027-03-09"; `end` is the last day of work. `after` lists the tasks it waits for. */
export type GanttTask = { id: string; label: string; start: string; end: string; group?: string; done?: number; color?: string; milestone?: boolean; after?: string[]; owner?: string; image?: string }
export type GanttEdit = 'move' | 'resize' | 'link' | 'unlink'
type Options = { tasks: GanttTask[]; scale?: GanttScale; today?: string; label?: string; onTasksChange?: (e: { tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }) => void; onPick?: (e: { task: GanttTask }) => void; onScaleChange?: (e: { scale: GanttScale }) => void }

const dayOf = (s: string) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5
const iso = (d: number) => new Date(d * 864e5).toISOString().slice(0, 10)
const say = (d: number, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(new Date(d * 864e5))
const PX: Record<GanttScale, number> = { day: 34, week: 15, month: 5.2 }
const ROW = 42, GROUP = 34
type Drag = { id: string; mode: 'move' | 'start' | 'end' | 'link'; from: GanttTask[]; x0: number; y0: number; moved: boolean }
type Local = { tasks: GanttTask[]; scale: GanttScale; picked: string; drag: Drag | null; wire: { x: number; y: number; to: string } | null; geo: number[] | null; lit: string; said: string; shut: Record<string, boolean>; room: number }

/** Moves everything that waits for `id` just far enough to start after it ends. */
export function pushAfter(tasks: GanttTask[], id: string): { tasks: GanttTask[]; moved: string[] } {
  const by = new Map(tasks.map((t) => [t.id, t])), moved: string[] = []
  const queue = [id]
  for (let guard = 0; queue.length && guard < 5000; guard++) {
    const at = by.get(queue.shift()!)!
    for (const t of by.values()) {
      if (!t.after?.includes(at.id)) continue
      const need = dayOf(at.end) + (t.milestone ? 0 : 1) - dayOf(t.start)
      if (need <= 0) continue
      by.set(t.id, { ...t, start: iso(dayOf(t.start) + need), end: iso(dayOf(t.end) + need) })
      if (!moved.includes(t.id)) moved.push(t.id)
      queue.push(t.id)
    }
  }
  return { tasks: tasks.map((t) => by.get(t.id)!), moved }
}
/** Whether `from` already waits, directly or not, for `to`. */
const waits = (tasks: GanttTask[], from: string, to: string, seen = new Set<string>()): boolean => {
  if (from === to) return true
  if (seen.has(from)) return false
  seen.add(from)
  return (tasks.find((t) => t.id === from)?.after ?? []).some((a) => waits(tasks, a, to, seen))
}

export function createGanttChart(options: Options) {
  let hold!: Ctx<Options, Local>
  let tw: ReturnType<typeof tweener> | undefined
  // The days shown never shrink while you work: only new work past the edge widens them.
  let span = { a: Infinity, b: -Infinity }
  const reach = (tasks: GanttTask[]) => {
    for (const t of tasks) { span.a = Math.min(span.a, dayOf(t.start) - 4); span.b = Math.max(span.b, dayOf(t.end) + 10) }
    if (span.a > span.b) span = { a: dayOf('2027-01-01'), b: dayOf('2027-01-31') }
    // Whole weeks, from a Monday.
    span.a -= (new Date(span.a * 864e5).getUTCDay() + 6) % 7
    return span
  }
  const rowsOf = (l: Local) => {
    const out: { id: string; label: string; group: boolean; y: number; h: number; task?: GanttTask; i: number; count: number }[] = []
    let y = 0, last: string | undefined
    l.tasks.forEach((t, i) => {
      if (t.group && t.group !== last) { out.push({ id: `group-${t.group}`, label: t.group, group: true, y, h: GROUP, i: -1, count: l.tasks.filter((x) => x.group === t.group).length }); y += GROUP }
      last = t.group
      if (t.group && l.shut[t.group]) return
      out.push({ id: t.id, label: t.label, group: false, y, h: ROW, task: t, i, count: 0 })
      y += ROW
    })
    return { rows: out, height: y }
  }
  /** Left edge and width of every task, in pixels. */
  const target = (l: Local) => { const px = PX[l.scale], { a } = reach(l.tasks); return l.tasks.flatMap((t) => (t.milestone ? [(dayOf(t.end) + 1 - a) * px, 0] : [(dayOf(t.start) - a) * px, (dayOf(t.end) - dayOf(t.start) + 1) * px])) }
  const view = (p: Options, l: Local) => {
    const px = PX[l.scale], { a, b: last } = reach(l.tasks), b = Math.max(last, a + Math.ceil(l.room / px) - 1), days = b - a + 1
    const goal = target(l), geo = l.geo && l.geo.length === goal.length ? l.geo : goal
    const { rows, height } = rowsOf(l)
    const rowOf = new Map(rows.filter((r) => r.task).map((r) => [r.id, r]))
    // What a picked or hovered task touches: what it waits for and what waits for it.
    const focus = l.drag?.id || l.lit || l.picked
    const months: { id: string; label: string; x: string; w: string }[] = [], ticks: { id: string; label: string; sub: string; x: string; w: string; rest: boolean; today: boolean }[] = []
    for (let d = a; d <= b; ) {
      const date = new Date(d * 864e5), next = Math.min(b + 1, Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1) / 864e5)
      const w = (next - d) * px
      months.push({ id: iso(d).slice(0, 7), label: w > 90 ? say(d, { month: 'long', year: 'numeric' }) : w > 34 ? say(d, { month: 'short' }) : '', x: `${(d - a) * px}px`, w: `${w}px` })
      d = next
    }
    const today = p.today ? dayOf(p.today) : NaN
    const by = l.scale === 'day' ? 1 : 7
    if (l.scale !== 'month') for (let d = a; d <= b; d += by) ticks.push({ id: iso(d), label: say(d, { day: 'numeric' }), sub: by === 1 ? say(d, { weekday: 'narrow' }) : '', x: `${(d - a) * px}px`, w: `${by * px}px`, rest: by === 1 && [0, 6].includes(new Date(d * 864e5).getUTCDay()), today: d === today })
    const bars = rows.filter((r) => r.task).map((r) => {
      const t = r.task!, x = geo[r.i * 2], w = geo[r.i * 2 + 1], n = dayOf(t.end) - dayOf(t.start) + 1
      const waitsFor = (t.after ?? []).map((id) => l.tasks.find((o) => o.id === id)?.label).filter(Boolean)
      return {
        id: t.id, label: t.label, x: `${x.toFixed(1)}px`, w: `${w.toFixed(1)}px`, y: `${r.y}px`, color: t.color, done: `${Math.round((t.done ?? 0) * 100)}%`, milestone: !!t.milestone, inside: w > t.label.length * 7.2 + 20, image: t.image ?? '',
        picked: l.picked === t.id, dragging: l.drag?.id === t.id && l.drag.moved && l.drag.mode !== 'link', aim: l.wire?.to === t.id,
        aria: `${t.label}, ${t.milestone ? say(dayOf(t.end), { day: 'numeric', month: 'long' }) : `${say(dayOf(t.start), { day: 'numeric', month: 'long' })} to ${say(dayOf(t.end), { day: 'numeric', month: 'long' })}, ${n} ${n === 1 ? 'day' : 'days'}`}${t.done ? `, ${Math.round(t.done * 100)}% done` : ''}${waitsFor.length ? `, after ${waitsFor.join(' and ')}` : ''}`,
      }
    })
    const links = l.tasks.flatMap((t, i) => (t.after ?? []).flatMap((from) => {
      const j = l.tasks.findIndex((o) => o.id === from), r0 = rowOf.get(from), r1 = rowOf.get(t.id)
      if (j < 0 || !r0 || !r1) return []
      const m0 = l.tasks[j].milestone, x0 = geo[j * 2] + geo[j * 2 + 1] + (m0 ? 9 : 0), y0 = r0.y + ROW / 2, x1 = geo[i * 2] - (t.milestone ? 10 : 2), y1 = r1.y + ROW / 2, down = y1 > y0 ? 1 : -1, q = 7
      // Out of the end, down a lane, into the start; round the back when there is no room.
      const lane = x0 + 10
      const d = x1 - 8 >= lane + q
        ? `M${x0} ${y0}H${lane - q}Q${lane} ${y0} ${lane} ${y0 + q * down}V${y1 - q * down}Q${lane} ${y1} ${lane + q} ${y1}H${x1 - 5}`
        : `M${x0} ${y0}H${lane - q}Q${lane} ${y0} ${lane} ${y0 + q * down}V${y0 + (ROW / 2 - q) * down}Q${lane} ${y0 + (ROW / 2) * down} ${lane - q} ${y0 + (ROW / 2) * down}H${x1 - 14 + q}Q${x1 - 14} ${y0 + (ROW / 2) * down} ${x1 - 14} ${y0 + (ROW / 2 + q) * down}V${y1 - q * down}Q${x1 - 14} ${y1} ${x1 - 14 + q} ${y1}H${x1 - 5}`
      return [{ id: `${from}>${t.id}`, d, tip: `M${x1 - 6} ${y1 - 4}L${x1} ${y1}L${x1 - 6} ${y1 + 4}Z`, lit: focus === from || focus === t.id, dim: !!focus && focus !== from && focus !== t.id }]
    }))
    const w = l.wire && l.drag && rowOf.get(l.drag.id), wi = l.drag ? l.tasks.findIndex((t) => t.id === l.drag!.id) : -1
    return {
      label: p.label ?? 'Plan', scale: l.scale as string, scales: [{ id: 'day', label: 'Days' }, { id: 'week', label: 'Weeks' }, { id: 'month', label: 'Months' }],
      range: `${say(Math.min(...l.tasks.map((t) => dayOf(t.start)), b), { day: 'numeric', month: 'short' })} – ${say(Math.max(...l.tasks.map((t) => dayOf(t.end)), a), { day: 'numeric', month: 'short', year: 'numeric' })}`,
      rows: rows.map((r) => ({ id: r.id, label: r.label, group: r.group, y: `${r.y}px`, h: `${r.h}px`, sub: r.group ? `${r.count}` : (r.task!.owner ?? ''), image: r.task?.image ?? '', open: r.group ? !l.shut[r.label] : undefined, picked: l.picked === r.id, color: r.task?.color })),
      months, ticks, bars, links,
      today: today >= a && today <= b ? `${(today - a + 0.5) * px}px` : '',
      wide: `${days * px}px`, tall: `${height}px`, unit: `${px * (l.scale === 'day' ? 1 : 7)}px`, weekend: l.scale === 'day' ? `${px}px` : '0px',
      wire: w && l.wire ? `M${geo[wi * 2] + geo[wi * 2 + 1]} ${w.y + ROW / 2}L${l.wire.x} ${l.wire.y}` : '',
      dragging: l.drag?.moved ? l.drag.mode : undefined, said: l.said,
    }
  }
  const c = define(options, {
    props: ['tasks', 'scale', 'today', 'label'],
    local: { tasks: options.tasks ?? [], scale: options.scale ?? 'day', picked: '', drag: null, wire: null, geo: null, lit: '', said: '', shut: {}, room: 0 } as Local,
    view,
    actions: (ctx) => {
      hold = ctx
      /** Glides the bars, and the arrows with them, to where they now belong. */
      const glide = (instant = false) => {
        const l = ctx.local(), now = target(l)
        if (!tw || instant) { tw?.stop(); ctx.update({ geo: now }); return }
        tw.to(now, { from: l.geo && l.geo.length === now.length ? l.geo : now })
      }
      const commit = (tasks: GanttTask[], id: string, change: GanttEdit, moved: string[] = []) => {
        const task = tasks.find((t) => t.id === id)!
        ctx.update({ tasks, said: `${view(ctx.props(), { ...ctx.local(), tasks }).bars.find((x) => x.id === id)?.aria ?? ''}${moved.length ? `. ${moved.length} more moved along` : ''}` })
        glide()
        ctx.emit('tasksChange', { tasks, task, change, moved })
      }
      const shift = (id: string, by: number, edge?: 'start' | 'end') => {
        const l = ctx.local(), t = l.tasks.find((x) => x.id === id)
        if (!t || !by) return
        const s = dayOf(t.start), e = dayOf(t.end)
        const next = edge === 'start' ? { ...t, start: iso(Math.min(e, s + by)) } : edge === 'end' ? { ...t, end: iso(Math.max(s, e + by)) } : { ...t, start: iso(s + by), end: iso(e + by) }
        if (next.start === t.start && next.end === t.end) return
        const r = pushAfter(l.tasks.map((x) => (x.id === id ? next : x)), id)
        commit(r.tasks, id, edge ? 'resize' : 'move', r.moved)
      }
      return {
        zoom(scale: GanttScale) { if (scale === ctx.local().scale) return; ctx.update({ scale, geo: null }); ctx.emit('scaleChange', { scale }) },
        pick(id: string) { const task = ctx.local().tasks.find((t) => t.id === id); ctx.update({ picked: id }); if (task) ctx.emit('pick', { task }) },
        fold(group: string) { const l = ctx.local(); ctx.update({ shut: { ...l.shut, [group]: !l.shut[group] } }) },
        /** Move a task by whole days; what waits for it moves along. */
        moveBy(id: string, days: number) { shift(id, Math.round(days)) },
        /** Make a task longer or shorter by whole days. */
        stretchBy(id: string, days: number) { shift(id, Math.round(days), 'end') },
        /** `id` waits for `after`; asking again unties them. */
        tie(id: string, after: string) {
          const l = ctx.local(), t = l.tasks.find((x) => x.id === id)
          if (!t || id === after || !l.tasks.some((x) => x.id === after)) return
          if (t.after?.includes(after)) { commit(l.tasks.map((x) => (x.id === id ? { ...x, after: x.after!.filter((a) => a !== after) } : x)), id, 'unlink'); return }
          if (waits(l.tasks, after, id)) { ctx.update({ said: 'That would go in a circle' }); return }
          const r = pushAfter(l.tasks.map((x) => (x.id === id ? { ...x, after: [...(x.after ?? []), after] } : x)), after)
          commit(r.tasks, id, 'link', r.moved)
        },
        onShift: shift, onGlide: glide,
      }
    },
    mount(el, ctx, actions) {
      if (!el) return
      tw = tweener((geo) => ctx.update({ geo: [...geo] }), 420)
      const scroller = el.querySelector<HTMLElement>('[data-slot="gantt-chart-view"]')!, plot = () => el.querySelector<HTMLElement>('[data-slot="gantt-chart-plot"]')!
      const ro = new ResizeObserver(() => { const room = scroller.clientWidth - (el.querySelector<HTMLElement>('[data-slot="gantt-chart-names"]')?.offsetWidth ?? 0); if (Math.abs(room - ctx.local().room) > 1) ctx.update({ room }) })
      ro.observe(scroller)
      // Open on today, a third of the way in.
      const p = ctx.props()
      if (p.today) { const l = ctx.local(); scroller.scrollLeft = (dayOf(p.today) - span.a) * PX[l.scale] - (scroller.clientWidth - 200) / 3 }
      const barAt = (x: number, y: number) => document.elementsFromPoint(x, y).map((n) => n.closest<HTMLElement>('[data-slot="gantt-chart-bar"]')).find((n) => n && el.contains(n))?.dataset.id ?? ''
      let point = { x: 0, y: 0, id: 0, s0: 0 }, roll = 0
      const follow = () => {
        const l = ctx.local(), d = l.drag
        if (!d) return
        if (d.mode === 'link') {
          const r = plot().getBoundingClientRect(), to = barAt(point.x, point.y)
          ctx.update({ wire: { x: point.x - r.left, y: point.y - r.top, to: to && to !== d.id && !waits(l.tasks, d.id, to) ? to : '' } })
          return
        }
        const dx = point.x - d.x0 + scroller.scrollLeft - point.s0, px = PX[l.scale], by = Math.round(dx / px), i = d.from.findIndex((t) => t.id === d.id), t = d.from[i]
        const s = dayOf(t.start), e = dayOf(t.end), next = d.mode === 'move' ? { ...t, start: iso(s + by), end: iso(e + by) } : d.mode === 'start' ? { ...t, start: iso(Math.min(e, s + by)) } : { ...t, end: iso(Math.max(s, e + by)) }
        const r = pushAfter(d.from.map((x) => (x.id === d.id ? next : x)), d.id)
        if (r.tasks.some((x, k) => x.start !== l.tasks[k].start || x.end !== l.tasks[k].end)) { const a = span.a; ctx.update({ tasks: r.tasks }); reach(r.tasks); if (span.a !== a) scroller.scrollLeft += (a - span.a) * px }
        // The bar under the pointer stays under it; the others spring to their days.
        const geo = target(ctx.local()), at = target({ ...l, tasks: d.from })
        const free = d.mode === 'move' ? [at[i * 2] + dx, at[i * 2 + 1]] : d.mode === 'start' ? [Math.min(at[i * 2] + dx, at[i * 2] + at[i * 2 + 1] - px), Math.max(px, at[i * 2 + 1] - dx)] : [at[i * 2], Math.max(px, at[i * 2 + 1] + dx)]
        const was = ctx.local().geo ?? geo
        ctx.update({ geo: geo.map((v, k) => (k === i * 2 ? free[0] : k === i * 2 + 1 ? free[1] : was[k] + (v - was[k]) * 0.35)) })
      }
      const tick = () => {
        roll = 0
        const d = ctx.local().drag
        if (!d) return
        if (d.moved) {
          const r = scroller.getBoundingClientRect(), dx = point.x > r.right - 36 ? 10 : point.x < r.left + 220 && scroller.scrollLeft > 0 && point.x > r.left ? (point.x < r.left + 200 ? -10 : 0) : 0
          if (dx) scroller.scrollLeft += dx
          follow()
        }
        roll = requestAnimationFrame(tick)
      }
      const onDown = (e: PointerEvent) => {
        const t = e.target as Element, bar = t.closest<HTMLElement>('[data-slot="gantt-chart-bar"]')
        if (e.button || !bar) return
        const l = ctx.local(), id = bar.dataset.id!, task = l.tasks.find((x) => x.id === id)!
        if (e.pointerType === 'touch' && l.picked !== id) return
        const mode = (t.closest<HTMLElement>('[data-grab]')?.dataset.grab ?? 'move') as Drag['mode']
        point = { x: e.clientX, y: e.clientY, id: e.pointerId, s0: scroller.scrollLeft }
        el.setPointerCapture(e.pointerId)
        tw?.stop()
        ctx.update({ drag: { id, mode: task.milestone && mode !== 'link' ? 'move' : mode, from: l.tasks, x0: e.clientX, y0: e.clientY, moved: false }, geo: target(l) })
        roll ||= requestAnimationFrame(tick)
      }
      const onMove = (e: PointerEvent) => {
        const d = ctx.local().drag
        if (!d) { const id = (e.target as Element).closest<HTMLElement>('[data-slot="gantt-chart-bar"]')?.dataset.id ?? ''; if (id !== ctx.local().lit) ctx.update({ lit: id }); return }
        if (e.pointerId !== point.id) return
        point.x = e.clientX
        point.y = e.clientY
        if (!d.moved && Math.hypot(point.x - d.x0, point.y - d.y0) > 3) ctx.update({ drag: { ...d, moved: true } })
      }
      const end = (cancel: boolean) => {
        const l = ctx.local(), d = l.drag
        if (!d) return
        if (el.hasPointerCapture(point.id)) el.releasePointerCapture(point.id)
        const to = l.wire?.to
        ctx.update({ drag: null, wire: null, ...(cancel ? { tasks: d.from } : {}) })
        if (cancel) { actions.onGlide(); return }
        if (!d.moved) { actions.pick(d.id); el.querySelector<HTMLElement>(`[data-id="${CSS.escape(d.id)}"] [data-slot="gantt-chart-press"]`)?.focus({ preventScroll: true }); return }
        if (d.mode === 'link') { if (to) actions.tie(to, d.id); return }
        const moved = l.tasks.filter((t, i) => t.id !== d.id && t.start !== d.from[i].start).map((t) => t.id), task = l.tasks.find((t) => t.id === d.id)!, was = d.from.find((t) => t.id === d.id)!
        actions.onGlide()
        ctx.update({ picked: d.id })
        if (task.start !== was.start || task.end !== was.end) ctx.emit('tasksChange', { tasks: l.tasks, task, change: d.mode === 'move' ? 'move' : 'resize', moved })
      }
      const onUp = (e: PointerEvent) => { if (e.pointerId === point.id) { if (ctx.local().drag?.moved) { point.x = e.clientX || point.x; point.y = e.clientY || point.y; if (e.type === 'pointerup') follow() } end(e.type === 'pointercancel') } }
      const onLeave = () => { if (ctx.local().lit && !ctx.local().drag) ctx.update({ lit: '' }) }
      const onClick = (e: MouseEvent) => { const id = (e.target as Element).closest<HTMLElement>('[data-slot="gantt-chart-bar"]')?.dataset.id; if (id && (e.detail === 0 || ctx.local().picked !== id) && !ctx.local().drag) actions.pick(id) }
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && ctx.local().drag) { end(true); return }
        const id = (e.target as Element).closest<HTMLElement>('[data-slot="gantt-chart-bar"]')?.dataset.id
        const by = ({ ArrowLeft: -1, ArrowRight: 1 } as Record<string, number>)[e.key]
        if (id && by) { e.preventDefault(); actions.onShift(id, by * (e.ctrlKey || e.metaKey ? 7 : 1), e.shiftKey ? 'end' : undefined); return }
        if (id && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); const all = [...el.querySelectorAll<HTMLElement>('[data-slot="gantt-chart-press"]')], i = all.indexOf(e.target as HTMLElement); all[clamp(i + (e.key === 'ArrowUp' ? -1 : 1), 0, all.length - 1)]?.focus() }
      }
      const on: [string, (e: never) => void][] = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onUp], ['pointerleave', onLeave], ['click', onClick], ['keydown', onKey]]
      for (const [k, f] of on) el.addEventListener(k, f as EventListener)
      return () => { ro.disconnect(); tw?.stop(); cancelAnimationFrame(roll); for (const [k, f] of on) el.removeEventListener(k, f as EventListener) }
    },
  })
  return {
    ...c,
    setTasks(tasks: GanttTask[]) { c.setOptions({ tasks }); const l = hold.local(); if (tasks !== l.tasks && !l.drag) { const same = (tasks ?? []).length === l.tasks.length; hold.update({ tasks: tasks ?? [], geo: same ? (l.geo ?? target(l)) : null }); if (same) c.onGlide() } },
    setScale(s: GanttScale | undefined) { c.setOptions({ scale: s }); if (s && s !== hold.local().scale) hold.update({ scale: s, geo: null }) },
  }
}
