// Terminal: a window that types out commands and prints their output, line by line, with a
// blinking cursor. Replays on demand.
import { store } from '../store'

export interface TerminalLine { id: string; kind: 'command' | 'output' | 'success'; text: string }
export interface TerminalRow { id: string; kind: string; text: string; typing: boolean }

export function createTerminal(options: { lines: TerminalLine[]; heading?: string; speed?: number; loop?: boolean }) {
  let lines = options.lines ?? []
  let speed = options.speed ?? 1
  let timer = 0
  const s = store({ rows: [] as TerminalRow[], title: options.heading ?? 'Terminal', done: false })
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const run = () => {
    clearTimeout(timer)
    const shown: TerminalRow[] = []
    let i = 0
    const nextLine = () => {
      if (i >= lines.length) {
        s.set({ rows: [...shown], done: true })
        if (options.loop) timer = window.setTimeout(run, 2600)
        return
      }
      const line = lines[i++]
      if (line.kind !== 'command' || still()) {
        shown.push({ id: line.id, kind: line.kind, text: line.text, typing: false })
        s.set({ rows: [...shown], done: false })
        timer = window.setTimeout(nextLine, (line.kind === 'command' ? 350 : 160) / speed)
        return
      }
      let n = 0
      const row = { id: line.id, kind: line.kind, text: '', typing: true }
      shown.push(row)
      const type = () => {
        n++
        shown[shown.length - 1] = { ...row, text: line.text.slice(0, n), typing: n < line.text.length }
        s.set({ rows: [...shown], done: false })
        timer = window.setTimeout(n < line.text.length ? type : nextLine, n < line.text.length ? (28 + Math.random() * 40) / speed : 420 / speed)
      }
      timer = window.setTimeout(type, 200 / speed)
    }
    nextLine()
  }
  return {
    ...s,
    mount(_root?: HTMLElement) {
      run()
    },
    setLines(next: TerminalLine[]) {
      lines = next ?? []
      run()
    },
    setHeading(next: string | undefined) {
      s.set({ title: next ?? 'Terminal' })
    },
    setSpeed(next: number | undefined) {
      speed = next ?? 1
    },
    replay() {
      run()
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
