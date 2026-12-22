// Hero with a calendar that defends itself: a week with focus blocks in it. Send it a meeting, or
// drag one onto a focus block, and the meeting slides to the nearest free time. Below the promise
// sits one email field. A first meeting arrives by itself when the week scrolls into view.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { animate } from 'animejs'
import { define } from '../define'
import { timing } from '../motion'
import { spring, type SpringRun } from '../physics'

export interface CalendarEvent {
  id: string
  title: string
  /** The column, from 0. */
  day: number
  /** Hours on a 24-hour clock; halves are fine (13.5 is 13:30). */
  start: number
  length: number
  /** `focus` is never given up; a `meeting` moves. */
  kind: 'focus' | 'meeting'
  who?: string
}
/** A meeting somebody tries to book over a focus block. */
export interface CalendarInvite { id: string; title: string; length: number; who?: string }
type Options = {
  heading: string; subheading?: string
  placeholder?: string; button?: string; note?: string
  /** Shown in place of the form; `{email}` is filled in. */
  done?: string
  days: string[]
  from?: number
  to?: number
  events: CalendarEvent[]
  invites?: CalendarInvite[]
  /** The button that sends the next invite. */
  invite?: string
  hint?: string
  /** What is said when a meeting moves: `{title}`, `{when}` and `{who}` are filled in. */
  moved?: string
  onSubscribe?: (e: { email: string }) => void
  onMove?: (e: { id: string; day: number; start: number }) => void
}

type Item = CalendarEvent & { homeDay: number; homeStart: number; guest?: boolean }
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const clock = (h: number) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHeroCalendar(options: Options) {
  const home = (list: CalendarEvent[] | undefined): Item[] => (list ?? []).map((e) => ({ ...e, homeDay: e.day, homeStart: e.start }))
  let source = options.events
  let items = home(source)
  let root: HTMLElement | undefined
  let sent = 0
  const timers = new Set<ReturnType<typeof setTimeout>>()
  const later = (fn: () => void, ms: number) => { const t = setTimeout(() => { timers.delete(t); fn() }, ms); timers.add(t) }
  // Where each event is now, in columns and hours from its home: the theme places it at its home,
  // and this moves it with `translate` in per cent, so it holds at any size.
  const at = new Map<string, { x: number; y: number }>()
  const runs = new Map<string, SpringRun[]>()

  const node = (id: string) => [...(root?.querySelectorAll<HTMLElement>('[data-slot="hero-calendar-event"]') ?? [])].find((e) => e.dataset.id === id)
  const place = (it: Item) => {
    const p = at.get(it.id)
    const el = node(it.id)
    if (el && p) el.style.translate = `${p.x * 100}% ${(p.y / it.length) * 100}%`
  }
  const glide = (it: Item, vx = 0, vy = 0) => {
    const p = at.get(it.id) ?? { x: 0, y: 0 }
    at.set(it.id, p)
    runs.get(it.id)?.forEach((r) => r.stop())
    const el = node(it.id)
    runs.set(it.id, [
      spring(p.x, it.day - it.homeDay, vx, (v) => { p.x = v; place(it) }, { response: 0.5, damping: 0.78, el }),
      spring(p.y, it.start - it.homeStart, vy, (v) => { p.y = v; place(it) }, { response: 0.5, damping: 0.78, el }),
    ])
  }

  return define(options, {
    props: ['heading', 'subheading', 'placeholder', 'button', 'note', 'done', 'days', 'from', 'to', 'events', 'invites', 'invite', 'hint', 'moved'],
    defaults: { placeholder: 'you@example.com', button: 'Get notified', done: 'You’re on the list. We’ll write to {email}.', from: 9, to: 18, invites: [], invite: 'Send it a meeting', moved: '{title} moved to {when}.' },
    local: { cols: 0, guard: '', dragging: '', busy: false, news: '', error: '', email: '', rev: 0 },
    reveal: 0.15,
    view: (p, l) => {
      if (p.events !== source) { source = p.events; items = home(source); at.clear() }
      const from = p.from ?? 9
      const to = p.to ?? 18
      const days = p.days ?? []
      const cols = Math.min(days.length, l.cols || days.length)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', placeholder: p.placeholder ?? '', button: p.button ?? '', note: p.note ?? '',
        invite: (p.invites ?? []).length ? p.invite ?? '' : '', hint: p.hint ?? '',
        days: days.slice(0, cols).map((label, i) => ({ id: `${i}`, label })),
        hours: Array.from({ length: Math.ceil(to - from) }, (_, i) => ({ id: `${i}`, label: clock(from + i) })),
        cols, rows: to - from,
        events: items.filter((e) => e.homeDay < cols && e.day < cols).map((e) => ({
          id: e.id, title: e.title, who: e.who ?? '', kind: e.kind,
          d: e.homeDay, s: e.homeStart - from, l: e.length,
          when: `${clock(e.start)}–${clock(e.start + e.length)}`,
          spoken: `${days[e.day] ?? ''} ${clock(e.start)}`,
          guard: l.guard === e.id, dragging: l.dragging === e.id, guest: !!e.guest, short: e.length < 1,
        })),
        news: l.news, busy: l.busy, error: l.error,
        joined: !!l.email, thanks: (p.done ?? '').replace('{email}', l.email),
      }
    },
    actions: (ctx) => {
      const range = () => ({ from: ctx.props().from ?? 9, to: ctx.props().to ?? 18, cols: Math.min(ctx.props().days?.length ?? 0, ctx.local().cols || 99) })
      const over = (id: string, day: number, start: number, length: number) => items.find((o) => o.id !== id && o.day === day && start < o.start + o.length && o.start < start + length)
      /** The free time nearest to where it was wanted; a day away counts as three hours. */
      const free = (it: Item, day: number, start: number) => {
        const { from, to, cols } = range()
        let best: { day: number; start: number; far: number } | undefined
        for (let d = 0; d < cols; d++) for (let s = from; s + it.length <= to; s += 0.5) {
          if (over(it.id, d, s, it.length)) continue
          const far = Math.abs(d - day) * 3 + Math.abs(s - start)
          if (!best || far < best.far) best = { day: d, start: s, far }
        }
        return best
      }
      const settle = (it: Item, day: number, start: number, vx = 0, vy = 0) => {
        const hit = over(it.id, day, start, it.length)
        const to = hit ? free(it, day, start) : { day, start }
        if (!to) return glide(it, vx, vy)
        const changed = to.day !== it.day || to.start !== it.start
        it.day = to.day
        it.start = to.start
        const p = ctx.props()
        const when = `${p.days[to.day]} ${clock(to.start)}`
        ctx.update({
          dragging: '', busy: false, guard: hit?.kind === 'focus' ? hit.id : '', rev: ctx.local().rev + 1,
          news: changed || hit ? (p.moved ?? '').replace('{title}', it.title).replace('{when}', when).replace('{who}', it.who || 'They') : ctx.local().news,
        })
        if (hit?.kind === 'focus') {
          const el = node(hit.id)
          if (el && !still()) animate(el, { scale: [1, 1.035, 1], ...timing({ duration: 520 }, el) })
          later(() => ctx.update({ guard: '' }), 1400)
        }
        glide(it, vx, vy)
        if (changed) ctx.emit('move', { id: it.id, day: to.day, start: to.start })
      }
      return {
        drop: settle, range,
        lift(id: string) { ctx.update({ dragging: id }) },
        /** Somebody books over a focus block: it lands there, then finds a free time. */
        receive() {
          if (ctx.local().busy) return
          const invites = ctx.props().invites ?? []
          const { cols } = range()
          const guards = items.filter((e) => e.kind === 'focus' && e.day < cols)
          if (!invites.length || !guards.length) return
          // Three guests at most, so the week never fills up.
          const guests = items.filter((e) => e.guest)
          if (guests.length >= Math.min(3, invites.length)) items = items.filter((e) => e !== guests[0])
          const next = invites[sent % invites.length]
          const guard = guards[sent % guards.length]
          const start = guard.start + Math.max(0, (guard.length - next.length) / 2)
          const it: Item = { ...next, id: `${next.id}-${sent}`, kind: 'meeting', guest: true, day: guard.day, start: Math.round(start * 2) / 2, homeDay: guard.day, homeStart: Math.round(start * 2) / 2 }
          sent++
          items = [...items, it]
          ctx.update({ busy: true, rev: ctx.local().rev + 1 })
          later(() => settle(it, it.day, it.start), still() ? 0 : 900)
        },
      }
    },
    mount: (el, ctx, actions) => {
      root = el
      if (!el) return
      const grid = el.querySelector<HTMLElement>('[data-slot="hero-calendar-list"]')
      let stopDrag = () => {}
      const onDown = (e: PointerEvent) => {
        const target = (e.target as Element).closest<HTMLElement>('[data-slot="hero-calendar-event"][data-kind="meeting"]')
        const it = target && items.find((x) => x.id === target.dataset.id)
        if (!target || !it || !grid || e.button > 0) return
        runs.get(it.id)?.forEach((r) => r.stop())
        const p = at.get(it.id) ?? { x: it.day - it.homeDay, y: it.start - it.homeStart }
        at.set(it.id, p)
        const { cols, from, to } = actions.range()
        const colW = grid.clientWidth / cols
        const rowH = grid.clientHeight / (to - from)
        const x0 = p.x
        const y0 = p.y
        const across = createVelocityTracker()
        const down = createVelocityTracker()
        stopDrag()
        stopDrag = bindDrag(grid, e, {
          threshold: 4,
          onMove: (m) => {
            if (ctx.local().dragging !== it.id) actions.lift(it.id)
            p.x = Math.min(cols - 1 - it.homeDay, Math.max(-it.homeDay, x0 + (m.x - e.clientX) / colW))
            p.y = Math.min(to - it.length - it.homeStart, Math.max(from - it.homeStart, y0 + (m.y - e.clientY) / rowH))
            across.add(m.event.timeStamp, p.x)
            down.add(m.event.timeStamp, p.y)
            place(it)
          },
          onEnd: (end) => {
            if (ctx.local().dragging !== it.id) return
            actions.drop(it, Math.round(it.homeDay + p.x), Math.round((it.homeStart + p.y) * 2) / 2, across.velocity(end.timeStamp), down.velocity(end.timeStamp))
          },
        })
      }
      const onSubmit = (e: Event) => {
        e.preventDefault()
        const input = el.querySelector<HTMLInputElement>('[data-slot="hero-calendar-input"]')
        const email = input?.value.trim() ?? ''
        if (!valid(email)) {
          ctx.update({ error: email ? 'That doesn’t look like an email address.' : 'Enter your email address.' })
          return input?.focus()
        }
        ctx.update({ error: '', email })
        ctx.emit('subscribe', { email })
      }
      const onInput = () => { if (ctx.local().error) ctx.update({ error: '' }) }
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('submit', onSubmit)
      el.addEventListener('input', onInput)
      // Five columns are too thin on a phone: it shows the first three days there.
      const fit = () => {
        const cols = el.clientWidth && el.clientWidth < 640 ? 3 : 99
        if (cols !== ctx.local().cols) ctx.update({ cols })
      }
      fit()
      const ro = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(fit)
      ro?.observe(el)
      let io: IntersectionObserver | undefined
      if (grid && typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver((entries) => {
          if (!entries.some((x) => x.isIntersecting)) return
          io?.disconnect()
          later(actions.receive, still() ? 0 : 1500)
        }, { threshold: 0.25 })
        io.observe(grid)
      }
      return () => {
        stopDrag()
        ro?.disconnect()
        io?.disconnect()
        timers.forEach(clearTimeout)
        timers.clear()
        runs.forEach((r) => r.forEach((x) => x.stop()))
        el.removeEventListener('pointerdown', onDown)
        el.removeEventListener('submit', onSubmit)
        el.removeEventListener('input', onInput)
      }
    },
  })
}
