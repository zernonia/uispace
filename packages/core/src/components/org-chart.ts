// Org chart: who reports to whom. Teams fold and unfold from the person who leads them; drag to look
// around, zoom with the wheel or the buttons, and walk it with the arrow keys.
import { store } from '../store'
import { clamp } from '../physics'
import { follow, type Follower } from '../follow'
import { reducedMotion, tweener } from './chart-kit'

export type OrgPerson = { id: string; name: string; role?: string; reportsTo?: string; image?: string; color?: string; open?: boolean }
type Options = { people: OrgPerson[]; label?: string; picked?: string; onPick?: (e: { person: OrgPerson }) => void }
type Spot = { x: number; y: number; side: boolean }

const CARD = 196, TALL = 62, GAPX = 18, GAPY = 46, LIST = 12, IN = 22

export function createOrgChart(options: Options) {
  let opts = { ...options, people: options.people ?? [] }
  let root: HTMLElement | undefined, view: Follower<'x' | 'y' | 'k'> | undefined
  let shut = new Set(opts.people.filter((p) => p.open === false).map((p) => p.id))
  let picked = options.picked ?? '', percent = 100, grabbing = false
  let spots = new Map<string, Spot>(), size = { w: 0, h: 0 }, geo = new Map<string, { x: number; y: number }>()
  const byId = () => new Map(opts.people.map((p) => [p.id, p]))
  const under = (id: string) => opts.people.filter((p) => p.reportsTo === id && p.id !== id)
  const tops = () => { const ids = byId(); return opts.people.filter((p) => !p.reportsTo || !ids.has(p.reportsTo)) }
  const count = (id: string, seen = new Set<string>()): number => under(id).reduce((n, p) => (seen.has(p.id) ? n : (seen.add(p.id), n + 1 + count(p.id, seen))), 0)
  // A tidy tree: a leader sits over the middle of the team; a team with nobody under it is a list.
  const arrange = () => {
    spots = new Map()
    let wide = 0, tall = 0
    const put = (p: OrgPerson, left: number, y: number, depth: number): { w: number; c: number } => {
      const kids = shut.has(p.id) || depth > 40 ? [] : under(p.id).filter((k) => !spots.has(k.id))
      spots.set(p.id, { x: 0, y, side: false })
      tall = Math.max(tall, y + TALL)
      let w = CARD, c = left + CARD / 2
      if (kids.length > 1 && kids.every((k) => shut.has(k.id) || !under(k.id).length)) {
        w = CARD + IN
        kids.forEach((k, i) => { const ky = y + TALL + 20 + i * (TALL + LIST); spots.set(k.id, { x: left + IN, y: ky, side: true }); tall = Math.max(tall, ky + TALL) })
      } else if (kids.length) {
        let x = left
        const centres = kids.map((k) => { const r = put(k, x, y + TALL + GAPY, depth + 1); x += r.w + GAPX; return r.c })
        w = Math.max(CARD, x - GAPX - left)
        c = kids.length === 1 && w === CARD ? centres[0] : (centres[0] + centres.at(-1)!) / 2
      }
      spots.get(p.id)!.x = c - CARD / 2
      wide = Math.max(wide, left + w)
      return { w, c }
    }
    let x = 0
    for (const t of tops()) x += put(t, x, 0, 0).w + GAPX * 2
    size = { w: wide, h: tall }
  }
  const build = () => {
    const ids = byId(), at = (id: string) => geo.get(id) ?? spots.get(id)!
    const chain = new Set<string>()
    for (let p = ids.get(picked); p && !chain.has(p.id); p = p.reportsTo ? ids.get(p.reportsTo) : undefined) chain.add(p.id)
    const shown = opts.people.filter((p) => spots.has(p.id))
    return {
      label: opts.label ?? 'Organisation', w: `${size.w}px`, h: `${size.h}px`, percent: `${percent}%`, grabbing,
      cards: shown.map((p) => {
        const n = under(p.id).length, all = count(p.id), boss = p.reportsTo ? ids.get(p.reportsTo) : undefined, { x, y } = at(p.id)
        return { id: p.id, name: p.name, role: p.role ?? '', image: p.image ?? '', initials: p.image ? '' : p.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join(''), color: p.color, x: `${x.toFixed(1)}px`, y: `${y.toFixed(1)}px`, team: n > 0, open: n > 0 && !shut.has(p.id), count: String(all), picked: p.id === picked, chain: chain.has(p.id) && p.id !== picked, aria: `${p.name}${p.role ? `, ${p.role}` : ''}${boss ? `, reports to ${boss.name}` : ''}${n ? `, ${all} ${all === 1 ? 'person' : 'people'} in the team` : ''}`, foldLabel: `${shut.has(p.id) ? 'Show' : 'Hide'} ${p.name}’s team, ${all} ${all === 1 ? 'person' : 'people'}` }
      }),
      lines: shown.filter((p) => p.reportsTo && spots.has(p.reportsTo)).map((p) => {
        const a = at(p.reportsTo!), b = at(p.id), side = spots.get(p.id)!.side, q = 8
        let d: string
        if (side) { const x = b.x - 11, y = b.y + TALL / 2; d = `M${x} ${a.y + TALL}V${y - q}Q${x} ${y} ${x + q} ${y}H${b.x}` }
        else { const x0 = a.x + CARD / 2, x1 = b.x + CARD / 2, m = (a.y + TALL + b.y) / 2, s = x1 > x0 ? 1 : -1, r = Math.min(q, Math.abs(x1 - x0) / 2); d = r < 1 ? `M${x0} ${a.y + TALL}V${b.y}` : `M${x0} ${a.y + TALL}V${m - r}Q${x0} ${m} ${x0 + r * s} ${m}H${x1 - r * s}Q${x1} ${m} ${x1} ${m + r}V${b.y}` }
        return { id: p.id, d, lit: chain.has(p.id) }
      }),
    }
  }
  arrange()
  const s = store(build())
  const refresh = () => s.set(build())
  let order: string[] = []
  const tw = tweener((v) => { order.forEach((id, i) => geo.set(id, { x: v[i * 2], y: v[i * 2 + 1] })); refresh() }, 520)
  /** Folds and unfolds glide: people come out of their leader, and the rest make room. */
  const reflow = (from?: string) => {
    const was = new Map([...spots.keys()].map((id) => [id, geo.get(id) ?? { ...spots.get(id)! }])), hold = from && was.get(from)
    arrange()
    order = [...spots.keys()]
    const start = order.flatMap((id) => { let p: string | undefined = id; while (p && !was.has(p)) p = byId().get(p)?.reportsTo; const at = (p && was.get(p)) || spots.get(id)!; return [at.x, at.y] })
    geo = new Map()
    tw.to(order.flatMap((id) => [spots.get(id)!.x, spots.get(id)!.y]), { from: start })
    // The person you pressed stays under the pointer.
    if (hold && view) { const now = spots.get(from!)!, k = view.get('k'); goal = { ...goal, x: goal.x + (hold.x - now.x) * k, y: goal.y + (hold.y - now.y) * k }; view.set(goal) }
  }
  let goal = { x: 0, y: 0, k: 1 }
  const paint = (v: Record<'x' | 'y' | 'k', number>) => {
    const el = root?.querySelector<HTMLElement>('[data-slot="org-chart-sheet"]')
    if (el) el.style.transform = `translate(${v.x.toFixed(1)}px, ${v.y.toFixed(1)}px) scale(${v.k.toFixed(4)})`
  }
  const frame = () => root!.querySelector<HTMLElement>('[data-slot="org-chart-view"]')!
  const go = (next: Partial<typeof goal>, now = false) => {
    goal = { ...goal, ...next }
    if (now) view?.snap(goal)
    else view?.set(goal)
    const pc = Math.round(goal.k * 100)
    if (pc !== percent) { percent = pc; refresh() }
  }
  const zoomAt = (k: number, px: number, py: number, now = false) => { const to = clamp(k, 0.25, 2), r = to / goal.k; go({ k: to, x: px - (px - goal.x) * r, y: py - (py - goal.y) * r }, now) }
  const centre = (id: string) => { const p = spots.get(id), f = frame(); if (p) go({ x: f.clientWidth / 2 - (p.x + CARD / 2) * goal.k, y: f.clientHeight / 2.4 - (p.y + TALL / 2) * goal.k }) }
  const api = {
    ...s,
    /** Fold or unfold a person's team. */
    fold(id: string) { if (!under(id).length) return; if (shut.has(id)) shut.delete(id); else shut.add(id); reflow(id) },
    pick(id: string) { const person = byId().get(id); if (!person) return; picked = id; refresh(); opts.onPick?.({ person }) },
    /** Unfold down to a person, pick them and bring them to the middle. */
    find(id: string) {
      let p = byId().get(id)
      if (!p) return
      let opened = false
      for (const seen = new Set<string>(); p?.reportsTo && !seen.has(p.id); p = byId().get(p.reportsTo)) { seen.add(p.id); if (shut.delete(p.reportsTo)) opened = true }
      if (opened) reflow()
      api.pick(id)
      if (!root) return
      if (goal.k < 0.7) go({ k: 0.9 })
      centre(id)
    },
    /** Closer or further: pass 1 or -1. */
    zoom(by: number) { const f = frame(); zoomAt(goal.k * (by > 0 ? 1.25 : 0.8), f.clientWidth / 2, f.clientHeight / 2) },
    /** The whole chart in view. */
    fit(now = false) {
      const f = frame(), k = clamp(Math.min((f.clientWidth - 48) / size.w, (f.clientHeight - 48) / size.h), 0.25, 1)
      go({ k, x: (f.clientWidth - size.w * k) / 2, y: Math.max(24, (f.clientHeight - size.h * k) / 2) }, now === true)
    },
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      const f = frame()
      view = follow({ x: 0, y: 0, k: 1 }, paint, reducedMotion() ? 1 : 90)
      // Everyone, as long as names can still be read; otherwise the person picked, up close.
      let touched = false
      const open = () => { api.fit(true); if (goal.k < 0.6) { go({ k: 0.8 }, true); centre(picked && spots.has(picked) ? picked : opts.people[0]?.id ?? ''); view!.snap(goal) } }
      reopen = () => { if (!touched) open() }
      open()
      let drag: { x: number; y: number; id: number; moved: boolean } | null = null, vx = 0, vy = 0, last = 0
      const fingers = new Map<number, { x: number; y: number }>()
      const onDown = (e: PointerEvent) => {
        if (e.button || (e.target as Element).closest('[data-slot="org-chart-tools"]')) return
        touched = true
        fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
        drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }
        vx = vy = 0
      }
      const onMove = (e: PointerEvent) => {
        const was = fingers.get(e.pointerId)
        if (!was) return
        const gap = () => { const [a, c] = [...fingers.values()]; return Math.hypot(a.x - c.x, a.y - c.y) }
        if (fingers.size === 2) {
          const g0 = gap()
          fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
          const [a, c] = [...fingers.values()], r = f.getBoundingClientRect()
          if (drag) drag.moved = true
          zoomAt(goal.k * (gap() / g0), (a.x + c.x) / 2 - r.left, (a.y + c.y) / 2 - r.top, true)
          return
        }
        fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (!drag || e.pointerId !== drag.id) return
        if (!drag.moved) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return; drag.moved = true; f.setPointerCapture(e.pointerId); grabbing = true; refresh() }
        const dx = e.clientX - was.x, dy = e.clientY - was.y, dt = Math.max(1, e.timeStamp - last)
        last = e.timeStamp
        vx = vx * 0.6 + (dx / dt) * 0.4
        vy = vy * 0.6 + (dy / dt) * 0.4
        go({ x: goal.x + dx, y: goal.y + dy }, true)
      }
      let slid = false
      const onUp = (e: PointerEvent) => {
        fingers.delete(e.pointerId)
        if (!drag || e.pointerId !== drag.id) return
        slid = drag.moved
        setTimeout(() => { slid = false })
        // Let go while moving and it glides on; the chart never leaves the frame altogether.
        const glide = drag.moved && e.timeStamp - last < 60 ? 170 : 0
        const m = 90, w = size.w * goal.k, h = size.h * goal.k
        if (drag.moved) go({ x: clamp(goal.x + vx * glide, m - w, f.clientWidth - m), y: clamp(goal.y + vy * glide, m - h, f.clientHeight - m) })
        drag = null
        if (grabbing) { grabbing = false; refresh() }
      }
      const onWheel = (e: WheelEvent) => {
        // Ctrl, ⌘ or a pinch zooms; a plain wheel still scrolls the page.
        if (!e.ctrlKey && !e.metaKey) return
        e.preventDefault()
        const r = f.getBoundingClientRect()
        zoomAt(goal.k * Math.exp(-e.deltaY * (e.deltaMode ? 0.06 : 0.0045)), e.clientX - r.left, e.clientY - r.top)
      }
      const onClick = (e: MouseEvent) => { if (slid) { e.preventDefault(); e.stopPropagation() } }
      const card = (id: string) => el.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"] [data-slot="org-chart-press"]`)
      const onKey = (e: KeyboardEvent) => {
        const id = (e.target as Element).closest<HTMLElement>('[data-slot="org-chart-card"]')?.dataset.id
        if (!id) return
        const me = byId().get(id)!, peers = me.reportsTo && byId().has(me.reportsTo) ? under(me.reportsTo) : tops(), i = peers.findIndex((p) => p.id === id)
        let to: string | undefined
        if (e.key === 'ArrowUp') to = spots.get(id)!.side && i > 0 ? peers[i - 1].id : me.reportsTo
        else if (e.key === 'ArrowDown') { if (spots.get(id)!.side) to = peers[i + 1]?.id; else { if (shut.has(id)) api.fold(id); to = under(id)[0]?.id } }
        else if (e.key === 'ArrowLeft') to = spots.get(id)!.side ? me.reportsTo : peers[i - 1]?.id
        else if (e.key === 'ArrowRight') to = spots.get(id)!.side ? undefined : peers[i + 1]?.id
        else if (e.key === '+' || e.key === '=') { api.zoom(1); return }
        else if (e.key === '-') { api.zoom(-1); return }
        else if (e.key === '0') { api.fit(); return }
        else return
        e.preventDefault()
        if (to) requestAnimationFrame(() => card(to!)?.focus({ preventScroll: true }))
      }
      const onFocus = (e: FocusEvent) => {
        const c = (e.target as Element).closest<HTMLElement>('[data-slot="org-chart-card"]')
        f.scrollTop = f.scrollLeft = 0
        if (!c || !(e.target as Element).matches(':focus-visible')) return
        const r = c.getBoundingClientRect(), v = f.getBoundingClientRect(), m = 24
        const dx = r.left < v.left + m ? v.left + m - r.left : r.right > v.right - m ? v.right - m - r.right : 0, dy = r.top < v.top + m ? v.top + m - r.top : r.bottom > v.bottom - m ? v.bottom - m - r.bottom : 0
        if (dx || dy) go({ x: goal.x + dx, y: goal.y + dy })
      }
      let w0 = f.clientWidth
      const ro = new ResizeObserver(() => { if (f.clientWidth !== w0) { if (!touched) open(); else go({ x: goal.x + (f.clientWidth - w0) / 2 }, true); w0 = f.clientWidth } })
      ro.observe(f)
      const on: [string, (e: never) => void, AddEventListenerOptions?][] = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onUp], ['wheel', onWheel, { passive: false }], ['click', onClick, { capture: true }], ['keydown', onKey], ['focusin', onFocus]]
      for (const [k, h, o] of on) f.addEventListener(k, h as EventListener, o)
      stops = [() => ro.disconnect(), () => { for (const [k, h, o] of on) f.removeEventListener(k, h as EventListener, o) }]
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onPick: next.onPick ?? opts.onPick } },
    setPeople(people: OrgPerson[]) { opts = { ...opts, people: people ?? [] }; shut = new Set([...shut].filter((id) => opts.people.some((p) => p.id === id))); const fresh = !spots.size; if (root) reflow(); else { arrange(); refresh() } if (fresh && root) reopen() },
    setLabel(label?: string) { opts = { ...opts, label }; refresh() },
    setPicked(id?: string) { if (id && id !== picked) { if (root) { const quiet = opts.onPick; opts.onPick = undefined; api.find(id); opts.onPick = quiet } else { picked = id; refresh() } } },
    destroy() { tw.stop(); view?.stop(); stops.forEach((x) => x()); stops = [] },
  }
  let stops: (() => void)[] = [], reopen = () => {}
  return api
}
