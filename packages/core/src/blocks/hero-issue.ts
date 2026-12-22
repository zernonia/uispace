// Hero for something printed: an issue that opens. Turn the pages with the buttons, or take a page
// by its edge and pull; let go and it falls to whichever side it was heading for.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { define } from '../define'
import { spring, type SpringRun } from '../physics'

/** One page. The first is the cover, the last the back; an even number of pages. */
export interface IssuePage { id: string; image?: string; alt?: string; kicker?: string; title?: string; text?: string; /** `cover` sets the masthead large over the picture. */ kind?: 'cover' | 'photo' | 'text' }
type Options = {
  heading: string; subheading?: string; primary?: string; secondary?: string; note?: string
  masthead: string; issue?: string; pages: IssuePage[]
  onAction?: (e: { action: 'primary' | 'secondary' }) => void
  onTurn?: (e: { page: number }) => void
}
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHeroIssue(options: Options) {
  let root: HTMLElement | undefined
  const angle: number[] = [] // how far each leaf has turned, 0 to 1
  const runs: (SpringRun | undefined)[] = []
  const leaves = () => [...(root?.querySelectorAll<HTMLElement>('[data-slot="hero-issue-leaf"]') ?? [])]
  const paint = (i: number) => {
    const t = angle[i] ?? 0
    const el = leaves()[i]
    if (!el) return
    el.style.setProperty('--turn', `${(-180 * t).toFixed(2)}deg`)
    el.style.setProperty('--shade', `${(Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * 0.35).toFixed(3)}`)
  }
  const go = (i: number, to: number, v = 0) => {
    runs[i]?.stop()
    runs[i] = spring(angle[i] ?? 0, to, v, (n) => { angle[i] = Math.min(1.02, Math.max(-0.02, n)); paint(i) }, { response: 0.75, damping: 0.9, el: root })
  }
  return define(options, {
    props: ['heading', 'subheading', 'primary', 'secondary', 'note', 'masthead', 'issue', 'pages'],
    defaults: { primary: 'Subscribe' },
    // Leaves turned so far.
    local: { open: 0, moving: -1 },
    reveal: 0.15,
    view: (p, l) => {
      const pages = p.pages ?? []
      const count = Math.floor(pages.length / 2)
      const page = (x: IssuePage | undefined, back: boolean, i: number) => ({ id: x?.id ?? `${i}${back}`, image: x?.image ?? '', alt: x?.alt ?? '', kicker: x?.kicker ?? '', title: x?.title ?? '', text: x?.text ?? '', kind: x?.kind ?? (x?.image && !x?.text ? 'photo' : 'text'), n: `${i * 2 + (back ? 2 : 1)}` })
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', primary: p.primary ?? '', secondary: p.secondary ?? '', note: p.note ?? '', masthead: p.masthead ?? '', issue: p.issue ?? '',
        leaves: Array.from({ length: count }, (_, i) => {
          const turned = i < l.open
          return { id: `${i}`, i, front: page(pages[i * 2], false, i), back: page(pages[i * 2 + 1], true, i), turned, z: i === l.moving ? count + 1 : turned ? i : count - i, near: i === l.open || i === l.open - 1 }
        }),
        side: l.open === 0 ? 'cover' : l.open === count ? 'back' : 'open',
        first: l.open === 0, last: l.open === count,
        where: l.open === 0 ? 'Cover' : l.open === count ? 'Back cover' : `Pages ${l.open * 2} and ${l.open * 2 + 1}`,
      }
    },
    actions: (ctx) => {
      const total = () => Math.floor((ctx.props().pages?.length ?? 0) / 2)
      const settle = (i: number, turned: boolean, v = 0) => {
        ctx.update({ open: turned ? i + 1 : i, moving: i })
        go(i, turned ? 1 : 0, v)
        runs[i]?.done.then(() => { if (ctx.local().moving === i) ctx.update({ moving: -1 }) })
        ctx.emit('turn', { page: (turned ? i + 1 : i) * 2 })
      }
      return {
        settle,
        hold(i: number) { ctx.update({ moving: i }) },
        next() { if (ctx.local().open < total()) settle(ctx.local().open, true) },
        prev() { if (ctx.local().open > 0) settle(ctx.local().open - 1, false) },
        act(action: 'primary' | 'secondary') { ctx.emit('action', { action }) },
      }
    },
    mount: (el, ctx, actions) => {
      root = el
      const book = el?.querySelector<HTMLElement>('[data-slot="hero-issue-book"]')
      if (!el || !book) return
      let stopDrag = () => {}
      const onDown = (e: PointerEvent) => {
        if (e.button > 0) return
        const r = book.getBoundingClientRect()
        const spine = r.left + r.width / 2
        const forward = e.clientX >= spine
        const open = ctx.local().open
        const i = forward ? open : open - 1
        if (i < 0 || i >= Math.floor((ctx.props().pages?.length ?? 0) / 2)) return
        const half = r.width / 2
        const tracker = createVelocityTracker()
        let dragged = false
        stopDrag()
        stopDrag = bindDrag(book, e, {
          threshold: 5,
          onStart: () => { dragged = true; runs[i]?.stop(); actions.hold(i) },
          onMove: (m) => {
            // The edge follows the pointer: from one side of the spine (0) to the other (1).
            const t = Math.min(1, Math.max(0, forward ? (e.clientX - m.x) / (half * 1.6) : 1 - (m.x - e.clientX) / (half * 1.6)))
            angle[i] = t
            tracker.add(m.event.timeStamp, t)
            paint(i)
          },
          onEnd: (end) => {
            if (!dragged) return
            const v = tracker.velocity(end.timeStamp)
            const t = angle[i] ?? 0
            actions.settle(i, Math.abs(v) > 0.0012 ? v > 0 : t > 0.5, v)
          },
        })
        // A plain press turns the page.
        const up = (u: PointerEvent) => { if (!dragged && Math.abs(u.clientX - e.clientX) < 5) actions[forward ? 'next' : 'prev']() }
        el.addEventListener('pointerup', up, { once: true })
      }
      book.addEventListener('pointerdown', onDown)
      // It opens itself a little, once, to show that it does.
      let io: IntersectionObserver | undefined
      let timer: ReturnType<typeof setTimeout> | undefined
      if (typeof IntersectionObserver !== 'undefined' && !still()) {
        io = new IntersectionObserver((entries) => {
          if (!entries.some((x) => x.isIntersecting)) return
          io?.disconnect()
          timer = setTimeout(() => { if (ctx.local().open === 0 && ctx.local().moving < 0) actions.next() }, 1100)
        }, { threshold: 0.4 })
        io.observe(book)
      }
      return () => { stopDrag(); io?.disconnect(); clearTimeout(timer); runs.forEach((r) => r?.stop()); book.removeEventListener('pointerdown', onDown) }
    },
  })
}
