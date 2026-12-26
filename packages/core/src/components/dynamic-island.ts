// Dynamic island: a pill that grows to hold what is going on (a call, a timer, a song) and shrinks
// again. Its size is measured from its contents and sprung, so any text fits.
import { define } from '../define'
import { spring, type SpringRun } from '../physics'

export interface IslandAction { id: string; label: string; tone?: 'ok' | 'danger' }
export interface IslandActivity {
  id: string
  kind: 'call' | 'timer' | 'music' | 'note'
  title: string
  text?: string
  image?: string
  /** What the small pill shows on its right: "4:12", "Maya". */
  value?: string
  /** 0 to 1: a bar under a song or a timer. */
  progress?: number
  actions?: IslandAction[]
}
type Options = { activity?: IslandActivity | null; expanded?: boolean; label?: string; onExpandedChange?: (e: { expanded: boolean }) => void; onAction?: (e: { id: string; activity: string }) => void }

export function createDynamicIsland(options: Options) {
  let root: HTMLElement | undefined
  let run: SpringRun | undefined
  let size = { w: 0, h: 0 }
  let aim = ''
  const none: IslandActivity = { id: '', kind: 'note', title: '' }
  const c = define(options, {
    props: ['activity', 'expanded', 'label'],
    local: { open: null as boolean | null },
    view(p, l) {
      const a = p.activity ?? none
      const open = !!p.activity && (l.open ?? p.expanded ?? false)
      return {
        label: p.label ?? 'Live activity',
        has: !!p.activity,
        // One contents at a time, keyed so that a new one fades in.
        faces: [{ id: !p.activity ? 'rest' : `${open ? 'full' : 'small'}-${a.id}` }],
        open,
        kind: a.kind as string,
        title: a.title,
        text: a.text ?? '',
        image: a.image ?? '',
        value: a.value ?? '',
        hasBar: a.progress !== undefined,
        part: Math.min(1, Math.max(0, a.progress ?? 0)),
        actions: a.actions ?? [],
      }
    },
    actions: (ctx) => {
      const set = (expanded: boolean) => {
        const inside = !!root?.contains(document.activeElement)
        ctx.update({ open: expanded })
        ctx.emit('expandedChange', { expanded })
        // The pill and the open island are different contents: focus moves across with them.
        const hold = (tries = 0) => {
          const button = root?.querySelector<HTMLElement>('[data-slot="dynamic-island-toggle"]')
          if (button?.getAttribute('aria-expanded') === String(expanded)) button.focus({ preventScroll: true })
          else if (tries < 10) requestAnimationFrame(() => hold(tries + 1))
        }
        if (inside) hold()
      }
      return {
        toggle() { if (ctx.props().activity) set(!(ctx.local().open ?? ctx.props().expanded ?? false)) },
        /** Press one of the activity’s buttons: pass its id. */
        act(id: string) { ctx.emit('action', { id, activity: ctx.props().activity?.id ?? '' }) },
        fold() { if (ctx.props().activity && (ctx.local().open ?? ctx.props().expanded)) set(false) },
        follow() { ctx.update({ open: null }) },
      }
    },
    mount(el, _ctx, actions) {
      root = el
      const shell = el?.querySelector<HTMLElement>('[data-slot="dynamic-island-shell"]')
      if (!el || !shell) return
      const fit = (jump = false) => {
        const face = shell.querySelector<HTMLElement>('[data-slot="dynamic-island-face"]')
        if (!face) return
        const w = face.offsetWidth
        const h = face.offsetHeight
        if (!w || `${w}x${h}` === aim) return
        aim = `${w}x${h}`
        const from = { ...size }
        const paint = () => { shell.style.width = `${size.w.toFixed(1)}px`; shell.style.height = `${size.h.toFixed(1)}px` }
        run?.stop()
        if (jump || !from.w) { size = { w, h }; paint(); return }
        const grow = w * h > from.w * from.h
        run = spring(0, 1, 0, (k) => { size = { w: from.w + (w - from.w) * k, h: Math.max(20, from.h + (h - from.h) * k) }; paint() }, { response: grow ? 0.46 : 0.36, damping: grow ? 0.72 : 0.86, el })
      }
      fit(true)
      const watch = new MutationObserver(() => fit())
      watch.observe(shell, { childList: true, subtree: true, characterData: true })
      const sizes = new ResizeObserver(() => fit())
      sizes.observe(el)
      void document.fonts?.ready.then(() => fit(true))
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && root?.querySelector('[data-open]')) { actions.fold(); e.stopPropagation() } }
      const away = (e: PointerEvent) => { if (!el.contains(e.target as Node)) actions.fold() }
      el.addEventListener('keydown', onKey)
      document.addEventListener('pointerdown', away)
      return () => { watch.disconnect(); sizes.disconnect(); run?.stop(); el.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', away) }
    },
  })
  return {
    ...c,
    // A new activity decides for itself whether it opens.
    setActivity(a: IslandActivity | null | undefined) {
      const same = a?.id === options.activity?.id
      options = { ...options, activity: a }
      c.setActivity(a)
      if (!same) c.follow()
    },
    setExpanded(v: boolean | undefined) { c.setExpanded(v); c.follow() },
  }
}
