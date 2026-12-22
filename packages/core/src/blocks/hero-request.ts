// Hero with a request to try: code on one side of the panel, and what happens to the message on
// the other. Pick who it goes to (the code changes with it), press Send, and each step of the
// delivery lands one after another until the message arrives on the phone. It sends once by
// itself when it scrolls into view.
import { define } from '../define'

/** The same request in one language. `{{to}}` in the code becomes the chosen case's `to`. */
export interface RequestSample { id: string; label: string; code: string }
export interface RequestStep {
  id: string
  /** Where it was tried, e.g. "WhatsApp". */
  label: string
  /** What happened, e.g. "Not on WhatsApp". */
  text: string
  state: 'ok' | 'skip'
  /** e.g. "38 ms". */
  time?: string
}
/** One thing to try: who it goes to and how it gets there. */
export interface RequestCase { id: string; label: string; to: string; steps: RequestStep[]; /** The last word, e.g. "Delivered by SMS in 1.2 s". */ result: string; /** The app it lands in, e.g. "Messages". */ app: string }
type Options = {
  heading: string; subheading?: string; primary?: string; secondary?: string; note?: string
  samples: RequestSample[]; cases: RequestCase[]
  /** Who the message is from, and what it says. */
  sender?: string; message?: string; button?: string
  onAction?: (e: { action: 'primary' | 'secondary' }) => void
  onSend?: (e: { id: string }) => void
}

const WORDS = /^(import|from|const|let|await|async|new|return|def|for|in|if|else|print|curl|true|false|null|None|True|False)$/
const PIECE = /(\/\/.*$|#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-z_$][\w$]*)|(\d[\d_.]*)|([^A-Za-z_$\d"'#/]+|.)/g
const tokens = (line: string) => {
  const out: { id: string; kind: string; text: string }[] = []
  for (const m of line.matchAll(PIECE)) {
    const kind = m[1] ? 'comment' : m[2] ? 'string' : m[3] ? (WORDS.test(m[3]) ? 'word' : 'name') : m[4] ? 'number' : 'mark'
    out.push({ id: `${out.length}`, kind, text: m[0] })
  }
  return out
}
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHeroRequest(options: Options) {
  let timers: ReturnType<typeof setTimeout>[] = []
  const stop = () => { timers.forEach(clearTimeout); timers = [] }
  return define(options, {
    props: ['heading', 'subheading', 'primary', 'secondary', 'note', 'samples', 'cases', 'sender', 'message', 'button'],
    defaults: { primary: 'Get started', button: 'Send' },
    // `at`: steps shown so far; one past the last means it has arrived.
    local: { sample: '', pick: '', at: 0, running: false },
    reveal: 0.2,
    view: (p, l) => {
      const samples = p.samples ?? []
      const cases = p.cases ?? []
      const s = samples.find((x) => x.id === l.sample) ?? samples[0]
      const c = cases.find((x) => x.id === l.pick) ?? cases[0]
      const steps = c?.steps ?? []
      const arrived = steps.length > 0 && l.at > steps.length
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', primary: p.primary ?? '', secondary: p.secondary ?? '', note: p.note ?? '', sendLabel: p.button ?? '',
        samples: samples.map((x) => ({ id: x.id, label: x.label })),
        sample: s?.id ?? '',
        lines: (s?.code ?? '').replaceAll('{{to}}', c?.to ?? '').split('\n').map((line, i) => ({ id: `${i}`, tokens: tokens(line) })),
        cases: cases.map((x) => ({ id: x.id, label: x.label })),
        pick: c?.id ?? '',
        steps: steps.map((x, i) => ({ id: x.id, label: x.label, text: x.text, state: x.state, time: x.time ?? '', shown: l.at > i })),
        running: l.running, arrived,
        app: c?.app ?? '', sender: p.sender ?? '', message: p.message ?? '',
        status: arrived ? c?.result ?? '' : l.running ? 'Sending…' : '',
      }
    },
    actions: (ctx) => {
      const run = () => {
        stop()
        const cases = ctx.props().cases ?? []
        const c = cases.find((x) => x.id === ctx.local().pick) ?? cases[0]
        if (!c) return
        const end = c.steps.length + 1
        if (still()) return ctx.update({ at: end, running: false })
        ctx.update({ at: 0, running: true })
        for (let i = 1; i <= end; i++) timers.push(setTimeout(() => ctx.update({ at: i, running: i < end }), 260 + (i - 1) * 620))
      }
      return {
        language(id: string) { ctx.update({ sample: id }) },
        choose(id: string) { if (id !== ctx.local().pick) { ctx.update({ pick: id }); run() } },
        dispatch() {
          const id = ctx.local().pick || ctx.props().cases?.[0]?.id || ''
          ctx.emit('send', { id })
          run()
        },
        act(action: 'primary' | 'secondary') { ctx.emit('action', { action }) },
        replay: run,
      }
    },
    mount: (el, _ctx, actions) => {
      const panel = el?.querySelector('[data-slot="hero-request-panel"]')
      let io: IntersectionObserver | undefined
      if (panel && typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver((entries) => {
          if (!entries.some((e) => e.isIntersecting)) return
          io?.disconnect()
          timers.push(setTimeout(actions.replay, 700))
        }, { threshold: 0.3 })
        io.observe(panel)
      }
      return () => { io?.disconnect(); stop() }
    },
  })
}
