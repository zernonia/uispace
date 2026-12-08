// A bento of product moments: each card has a small eyebrow, a title and a line of copy over a
// fragment of real interface that comes alive as the grid scrolls in — a number counting up,
// bars growing, a command palette typing its query, rows of a list and an activity feed
// arriving one by one.
import { animate } from 'animejs'
import { store } from '../store'
import { onVisible } from './reveal'

export type BentoKind = 'metric' | 'bars' | 'command' | 'list' | 'activity'
export interface BentoLine { id: string; label: string; meta?: string; tone?: 'good' | 'warn' | 'bad' | 'neutral' | 'accent' }
export interface BentoCard {
  id: string
  /** A short tag above the title, e.g. "REPORTS". */
  eyebrow?: string
  title: string
  text: string
  kind: BentoKind
  /** metric: the number, with an optional prefix and suffix. */
  value?: number
  prefix?: string
  suffix?: string
  /** metric and bars: a small caption under the figure. */
  caption?: string
  /** bars: the heights, any scale. */
  bars?: number[]
  /** command: the query typed into the palette. */
  query?: string
  /** command, list and activity: the rows. */
  lines?: BentoLine[]
}
type Options = { eyebrow?: string; title: string; subtitle?: string; cards: BentoCard[] }

const initials = (s: string) => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export function createBentoProduct(options: Options) {
  let cards = options.cards ?? []
  let progress = 0
  let stop = () => {}
  let anim: { pause(): void } | undefined
  const fmt = (c: BentoCard, v: number) => `${c.prefix ?? ''}${Math.round(v).toLocaleString()}${c.suffix ?? ''}`
  const view = () => cards.map((c, index) => {
    const max = Math.max(1, ...(c.bars ?? []))
    const q = c.query ?? ''
    return {
      id: c.id,
      index,
      kind: c.kind,
      eyebrow: c.eyebrow ?? '',
      title: c.title,
      text: c.text,
      figure: fmt(c, (c.value ?? 0) * progress),
      final: fmt(c, c.value ?? 0),
      caption: c.caption ?? '',
      bars: (c.bars ?? []).map((v, i, all) => ({ id: `${i}`, h: `${Math.round((v / max) * 100)}%`, index: i, last: i === all.length - 1 })),
      typed: q.slice(0, Math.round(q.length * Math.min(1, progress * 1.4))),
      query: q,
      lines: (c.lines ?? []).map((l, i) => ({ id: l.id, label: l.label, meta: l.meta ?? '', tone: l.tone ?? 'neutral', avatar: initials(l.label), index: i })),
    }
  })
  const s = store({ eyebrow: options.eyebrow ?? '', title: options.title ?? '', subtitle: options.subtitle ?? '', cards: view(), visible: false })
  const play = () => {
    s.set({ visible: true })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress = 1
      return s.set({ cards: view() })
    }
    const t = { p: 0 }
    anim = animate(t, {
      p: 1,
      duration: 1600,
      delay: 250,
      ease: 'outQuart',
      onUpdate: () => {
        progress = t.p
        s.set({ cards: view() })
      },
    })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, play, 0.15)
    },
    setEyebrow: (v: string | undefined) => s.set({ eyebrow: v ?? '' }),
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setCards(v: BentoCard[]) {
      cards = v ?? []
      s.set({ cards: view() })
    },
    destroy() {
      stop()
      anim?.pause()
    },
  }
}
