// Hero for an assistant that shows its work: pick a question and the answer arrives sentence by
// sentence, each with the number of the source behind it. Point at a number, or press it, and its
// source lights up with the line it came from.
import { define } from '../define'

export interface AnswerSource { id: string; title: string; /** Where and when, e.g. "Nature Energy, 2025". */ from: string; /** The line the claim rests on. */ quote: string }
export interface AnswerSentence { id: string; text: string; /** The id of its source. */ source?: string }
export interface AnswerQuestion { id: string; /** Short, for the chip. */ label: string; question: string; sentences: AnswerSentence[]; sources: AnswerSource[]; /** e.g. "412 sources read in 9 minutes". */ work?: string }
type Options = {
  heading: string; subheading?: string; primary?: string; secondary?: string; note?: string
  questions: AnswerQuestion[]; questionsLabel?: string; sourcesLabel?: string
  onAction?: (e: { action: 'primary' | 'secondary' }) => void
  onSource?: (e: { id: string }) => void
}
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHeroAnswer(options: Options) {
  let timers: ReturnType<typeof setTimeout>[] = []
  const stop = () => { timers.forEach(clearTimeout); timers = [] }
  return define(options, {
    props: ['heading', 'subheading', 'primary', 'secondary', 'note', 'questions', 'questionsLabel', 'sourcesLabel'],
    defaults: { primary: 'Try it', questionsLabel: 'Ask', sourcesLabel: 'Sources' },
    local: { pick: '', at: 0, source: '' },
    reveal: 0.15,
    view: (p, l) => {
      const all = p.questions ?? []
      const q = all.find((x) => x.id === l.pick) ?? all[0]
      const sources = q?.sources ?? []
      const sentences = q?.sentences ?? []
      const done = l.at > sentences.length
      const shown = new Set(sentences.slice(0, l.at).map((s) => s.source))
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', primary: p.primary ?? '', secondary: p.secondary ?? '', note: p.note ?? '',
        questionsLabel: p.questionsLabel ?? '', sourcesLabel: p.sourcesLabel ?? '',
        chips: all.map((x) => ({ id: x.id, label: x.label })),
        pick: q?.id ?? '', question: q?.question ?? '', work: q?.work ?? '', done,
        sentences: sentences.map((s, i) => {
          const n = sources.findIndex((x) => x.id === s.source)
          return { id: s.id, text: s.text, shown: l.at > i, source: s.source ?? '', n: n < 0 ? '' : `${n + 1}`, label: n < 0 ? '' : `Source ${n + 1}: ${sources[n].title}`, on: !!s.source && s.source === l.source }
        }),
        sources: sources.map((s, i) => ({ ...s, n: `${i + 1}`, shown: shown.has(s.id), on: s.id === l.source })),
      }
    },
    actions: (ctx) => {
      const run = () => {
        stop()
        const all = ctx.props().questions ?? []
        const q = all.find((x) => x.id === ctx.local().pick) ?? all[0]
        if (!q) return
        const end = q.sentences.length + 1
        if (still()) return ctx.update({ at: end, source: q.sentences.find((s) => s.source)?.source ?? '' })
        ctx.update({ at: 0, source: '' })
        for (let i = 1; i <= end; i++) timers.push(setTimeout(() => ctx.update({ at: i, source: q.sentences[i - 1]?.source ?? ctx.local().source }), 420 + (i - 1) * 900))
      }
      return {
        replay: run,
        choose(id: string) { if (id !== ctx.local().pick) { ctx.update({ pick: id }); run() } },
        /** Light up a source. */
        cite(id: string) {
          if (!id || id === ctx.local().source) return
          ctx.update({ source: id })
          ctx.emit('source', { id })
        },
        act(action: 'primary' | 'secondary') { ctx.emit('action', { action }) },
      }
    },
    mount: (el, ctx, actions) => {
      const over = (e: Event) => {
        const cite = (e.target as Element).closest<HTMLElement>('[data-slot="hero-answer-cite"]')
        const end = ctx.props().questions?.length
        if (cite && end) actions.cite(cite.dataset.source ?? '')
      }
      el?.addEventListener('pointerover', over)
      el?.addEventListener('focusin', over)
      const panel = el?.querySelector('[data-slot="hero-answer-panel"]')
      let io: IntersectionObserver | undefined
      if (panel && typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver((entries) => {
          if (!entries.some((e) => e.isIntersecting)) return
          io?.disconnect()
          timers.push(setTimeout(actions.replay, 500))
        }, { threshold: 0.25 })
        io.observe(panel)
      }
      return () => { io?.disconnect(); stop(); el?.removeEventListener('pointerover', over); el?.removeEventListener('focusin', over) }
    },
  })
}
