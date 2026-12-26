// Streaming message: an answer that writes itself in word by word, as markdown, at a steady pace
// however unevenly the text arrives. Then copy it, rate it, try again, or go back to the last one.
// The markdown is drawn with DOM calls, never as HTML, so an answer can't smuggle in markup.
import { store } from '../store'

type Options = {
  answers: string[]
  index?: number
  streaming?: boolean
  speed?: number
  writeIn?: boolean
  onRetry?: (e: object) => void
  onRate?: (e: { value: 'up' | 'down' | null }) => void
  onAnswerChange?: (e: { index: number }) => void
}
type Block = { src: string; tag: string; items?: { text: string; n?: number }[]; text?: string; lang?: string }

/** Markdown to blocks: headings, lists, quotes, code fences and paragraphs. */
function parse(md: string): Block[] {
  const out: Block[] = []
  const lines = md.split('\n')
  for (let i = 0; i < lines.length; ) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    const from = i
    const fence = /^\s*```(\S*)/.exec(line)
    if (fence) {
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) i++
      out.push({ src: lines.slice(from, i + 1).join('\n'), tag: 'pre', text: lines.slice(from + 1, i).join('\n'), lang: fence[1] })
      i++
      continue
    }
    const head = /^(#{1,4})\s+(.*)/.exec(line)
    if (head) { out.push({ src: line, tag: head[1].length < 3 ? 'h3' : 'h4', text: head[2] }); i++; continue }
    const item = /^\s*(?:[-*]|(\d+)[.)])\s+(.*)/
    const first = item.exec(line)
    if (first) {
      const items: { text: string }[] = []
      const ordered = first[1] !== undefined
      for (let m; i < lines.length && (m = item.exec(lines[i])) && (m[1] !== undefined) === ordered; i++) items.push({ text: m[2] })
      out.push({ src: lines.slice(from, i).join('\n'), tag: ordered ? 'ol' : 'ul', items })
      continue
    }
    const quote = line.startsWith('>')
    while (i < lines.length && lines[i].trim() && (i === from || (!/^(#{1,4}\s|\s*```|\s*(?:[-*]|\d+[.)])\s)/.test(lines[i]) && lines[i].startsWith('>') === quote))) i++
    const src = lines.slice(from, i)
    out.push({ src: src.join('\n'), tag: quote ? 'blockquote' : 'p', text: src.map((l) => (quote ? l.replace(/^>\s?/, '') : l)).join(' ') })
  }
  return out
}

/** Inline marks as elements, every word in a span of its own. */
function inline(into: Element, text: string, word: (t: string) => HTMLElement) {
  // A mark still being written (**bol) closes itself for now.
  const re = /(\*\*|__)(.+?)(?:\1|$)|(\*)(?=\S)(.+?)(?:\*|$)|`([^`]+)(?:`|$)|\[([^\]]*)(?:\]\(([^)\s]*)(?:\)|$)|$)/g
  const words = (el: Element, t: string) => { for (const part of t.split(/(\s+)/)) if (part) el.append(/^\s/.test(part) ? part : word(part)) }
  let at = 0
  for (let m; (m = re.exec(text)); ) {
    words(into, text.slice(at, m.index))
    at = m.index + m[0].length
    if (m[5] !== undefined) {
      const el = word(m[5]); const code = document.createElement('code')
      code.textContent = m[5]; el.replaceChildren(code); into.append(el)
      continue
    }
    const link = m[6] !== undefined
    const el = document.createElement(m[2] !== undefined ? 'strong' : link ? 'a' : 'em')
    if (link && /^(https?:|mailto:|\/|#)/.test(m[7] ?? '')) { el.setAttribute('href', m[7]); el.setAttribute('rel', 'noopener') }
    if (link) words(el, m[6]); else inline(el, m[2] ?? m[4], word)
    into.append(el)
  }
  words(into, text.slice(at))
}

export function createStreamingMessage(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let box: HTMLElement | null = null
  let blocks: { src: string; el: HTMLElement; from: number; words: HTMLElement[] }[] = []
  let shown = 0 // words on the page
  let frame = 0
  let last = 0
  let owed = 0
  let copied: ReturnType<typeof setTimeout> | undefined
  const seen = new Set<number>()
  const index = () => Math.min(Math.max(0, opts.index ?? 0), Math.max(0, (opts.answers?.length ?? 1) - 1))
  const answer = () => opts.answers?.[index()] ?? ''
  let at = index()
  const s = store({ busy: !!options.streaming, copied: false, up: false, down: false, many: (options.answers?.length ?? 0) > 1, place: '', first: true, last: true, index: at })
  const place = () => {
    const n = opts.answers?.length ?? 0
    s.set({ many: n > 1, place: `${index() + 1} / ${n}`, first: index() === 0, last: index() >= n - 1, index: index() })
  }
  const build = (b: Block, from: number, count: (el: HTMLElement) => void) => {
    const el = document.createElement(b.tag)
    const word = (t: string) => {
      const w = document.createElement('span')
      w.dataset.slot = 'streaming-message-word'
      w.textContent = t
      count(w)
      return w
    }
    if (b.items) for (const it of b.items) { const li = document.createElement('li'); inline(li, it.text, word); el.append(li) }
    else if (b.tag === 'pre') {
      if (b.lang) el.dataset.lang = b.lang
      const code = document.createElement('code')
      b.text!.split('\n').forEach((l, i, all) => { const w = word(l + (i < all.length - 1 ? '\n' : '')); code.append(w) })
      el.append(code)
    } else inline(el, b.text ?? '', word)
    return el
  }
  // Only the blocks whose text changed are drawn again, so words already in don't flicker.
  const draw = () => {
    if (!box) return
    const next = parse(answer())
    let same = 0
    while (same < blocks.length && same < next.length && blocks[same].src === next[same].src) same++
    blocks.slice(same).forEach((b) => b.el.remove())
    blocks = blocks.slice(0, same)
    let n = same ? blocks[same - 1].from + blocks[same - 1].words.length : 0
    for (const b of next.slice(same)) {
      const words: HTMLElement[] = []
      const el = build(b, n, (w) => words.push(w))
      words.forEach((w, i) => { if (n + i < shown) w.dataset.in = 'still' })
      blocks.push({ src: b.src, el, from: n, words })
      box.append(el)
      n += words.length
    }
    mark()
  }
  const total = () => { const b = blocks.at(-1); return b ? b.from + b.words.length : 0 }
  const mark = () => {
    for (const b of blocks) {
      b.el.toggleAttribute('data-hidden', b.from >= shown)
      if (b.el.tagName === 'UL' || b.el.tagName === 'OL') for (const li of b.el.children) li.toggleAttribute('data-hidden', !li.querySelector('[data-in]'))
    }
  }
  const reveal = (to: number) => {
    for (const b of blocks) {
      if (b.from + b.words.length <= shown || b.from >= to) continue
      b.words.forEach((w, i) => { const k = b.from + i; if (k >= shown && k < to) w.dataset.in = '' })
    }
    shown = to
    mark()
  }
  const still = () => opts.writeIn === false || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  const tick = (t: number) => {
    frame = 0
    const dt = last ? Math.min(100, t - last) : 16
    last = t
    const left = total() - shown
    // It keeps the pace you set, and hurries when a lot of text is waiting.
    owed += (dt / 1000) * ((opts.speed ?? 24) + Math.max(0, left - 60) * 0.6)
    if (owed >= 1 && left > 0) { const n = Math.min(left, Math.floor(owed)); owed -= n; reveal(shown + n) }
    if (left <= 0) owed = 0
    if (shown < total() || opts.streaming) frame = requestAnimationFrame(tick)
    else finish()
  }
  const finish = () => {
    last = 0
    seen.add(at)
    if (s.getState().busy) s.set({ busy: false })
  }
  const run = () => {
    if (!box) return
    draw()
    if (still() || (seen.has(at) && !opts.streaming)) { reveal(total()); if (!opts.streaming) finish(); else s.set({ busy: true }); return }
    if (!s.getState().busy) s.set({ busy: true })
    if (!frame) frame = requestAnimationFrame(tick)
  }
  const reset = () => { cancelAnimationFrame(frame); frame = 0; last = 0; owed = 0; shown = 0; blocks.forEach((b) => b.el.remove()); blocks = [] }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      box = root?.querySelector('[data-slot="streaming-message-text"]') ?? null
      place()
      run()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onRetry: next.onRetry ?? opts.onRetry, onRate: next.onRate ?? opts.onRate, onAnswerChange: next.onAnswerChange ?? opts.onAnswerChange } },
    setAnswers(answers: string[]) { opts = { ...opts, answers: answers ?? [] }; place(); if (index() !== at) { at = index(); reset() } run() },
    setIndex(i: number | undefined) {
      opts = { ...opts, index: i }
      place()
      if (index() === at) return
      at = index()
      reset()
      s.set({ up: false, down: false })
      run()
    },
    setStreaming(streaming: boolean | undefined) { opts = { ...opts, streaming }; run() },
    setSpeed(speed: number | undefined) { opts = { ...opts, speed } },
    setWriteIn(writeIn: boolean | undefined) { opts = { ...opts, writeIn } },
    /** Copy the answer’s markdown. */
    copy() {
      void navigator.clipboard?.writeText(answer()).catch(() => {})
      s.set({ copied: true })
      clearTimeout(copied)
      copied = setTimeout(() => s.set({ copied: false }), 1600)
    },
    retry() { opts.onRetry?.({}) },
    /** Say whether the answer was good: "up" or "down"; the same again takes it back. */
    rate(value: 'up' | 'down') {
      const on = !s.getState()[value]
      s.set({ up: value === 'up' && on, down: value === 'down' && on })
      opts.onRate?.({ value: on ? value : null })
    },
    /** Go to the answer before (-1) or after (1). */
    turn(by: number) {
      const i = index() + by
      if (i >= 0 && i < (opts.answers?.length ?? 0)) opts.onAnswerChange?.({ index: i })
    },
    /** Show the rest of the answer at once. */
    skip() { reveal(total()) },
    destroy() { cancelAnimationFrame(frame); clearTimeout(copied) },
  }
}
