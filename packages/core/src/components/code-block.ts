// Code block: code with a file name, line numbers, highlighted lines and a copy button
// (the icon becomes a check). Long blocks collapse with "Show more".
import { store } from '../store'

export interface CodeLine { n: number; text: string; marked: boolean }

const parseLines = (spec: string) => {
  const out = new Set<number>()
  for (const part of spec.split(',')) {
    const [a, b] = part.split('-').map((x) => Number(x.trim()))
    if (!a) continue
    for (let i = a; i <= (b || a); i++) out.add(i)
  }
  return out
}

export function createCodeBlock(options: { code: string; filename?: string; highlight?: string; maxLines?: number; onCopy?: (e: { code: string }) => void }) {
  let opts = options
  let expanded = false
  let timer = 0
  const build = () => {
    const marked = parseLines(opts.highlight ?? '')
    const all = (opts.code ?? '').replace(/\n$/, '').split('\n').map((text, i) => ({ n: i + 1, text, marked: marked.has(i + 1) }))
    const max = opts.maxLines ?? 14
    const clipped = !expanded && all.length > max
    return { lines: clipped ? all.slice(0, max) : all, filename: opts.filename ?? '', clipped, long: all.length > max, expanded }
  }
  const s = store({ ...build(), copied: false })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setOptions(next: { onCopy?: (e: { code: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setCode(next: string) {
      opts = { ...opts, code: next ?? '' }
      s.set(build())
    },
    setFilename(next: string | undefined) {
      opts = { ...opts, filename: next }
      s.set(build())
    },
    setHighlight(next: string | undefined) {
      opts = { ...opts, highlight: next }
      s.set(build())
    },
    toggleExpand() {
      expanded = !expanded
      s.set(build())
    },
    async copy() {
      let ok = false
      try {
        await navigator.clipboard.writeText(opts.code ?? '')
        ok = true
      } catch {
        ok = false
      }
      clearTimeout(timer)
      s.set({ copied: true })
      if (ok) opts.onCopy?.({ code: opts.code ?? '' })
      timer = window.setTimeout(() => s.set({ copied: false }), 1500)
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
