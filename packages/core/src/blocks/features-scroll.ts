// Features told as you scroll: the steps scroll past on one side while a sticky panel on the
// other shows the step in the middle of the screen, cross-fading between them.
import { define } from '../define'

export interface ScrollFeature { id: string; title: string; text: string; hue: number; stat?: string; /** A picture of the step. */ image?: string; /** Or what is happening in it, line by line. */ lines?: { id: string; label: string; meta?: string; tone?: 'good' | 'warn' | 'bad' | 'neutral' | 'accent' }[] }
type Options = { heading: string; subheading?: string; items: ScrollFeature[] }

export function createFeaturesScroll(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'items'],
    defaults: { subheading: '' },
    local: { active: 0 },
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      items: (p.items ?? []).map((it, i) => ({ ...it, i, n: String(i + 1).padStart(2, '0'), on: i === l.active, stat: it.stat ?? '', image: it.image ?? '', plain: !it.image && !it.lines?.length, lines: (it.lines ?? []).map((x, j) => ({ id: x.id, j, label: x.label, meta: x.meta ?? '', tone: x.tone ?? 'neutral' })) })),
      progress: `${((l.active + 1) / Math.max(1, (p.items ?? []).length)) * 100}%`,
    }),
    actions: (ctx) => ({
      show(i: number) {
        ctx.update({ active: i })
      },
    }),
    mount(el, ctx) {
      if (!el || typeof IntersectionObserver === 'undefined') return
      // The step crossing the middle band of the viewport is the active one.
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) ctx.update({ active: Number((e.target as HTMLElement).dataset.index) })
      }, { rootMargin: '-45% 0px -45% 0px' })
      const watch = () => el.querySelectorAll<HTMLElement>('[data-slot="features-scroll-step"]').forEach((s) => io.observe(s))
      watch()
      const mo = new MutationObserver(watch)
      mo.observe(el, { childList: true, subtree: true })
      return () => { io.disconnect(); mo.disconnect() }
    },
  })
}
