// A code playground: the file beside a terminal; Run plays the output into the terminal.
import { define } from '../define'
import type { TerminalLine } from '../components/terminal'
export type { TerminalLine }

type Options = { heading?: string; subheading?: string; code: string; filename?: string; output: TerminalLine[]; onRun?: (e: { runs: number }) => void }

export function createDevPlayground(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'code', 'filename', 'output'],
    defaults: { filename: 'index.ts' },
    local: { lines: [] as TerminalLine[], runs: 0, running: false },
    reveal: 0.15,
    view: (p, l) => ({ heading: p.heading ?? '', subheading: p.subheading ?? '', code: p.code ?? '', filename: p.filename ?? '', lines: l.lines, running: l.running, runLabel: l.running ? 'Running…' : l.runs ? 'Run again' : 'Run', empty: !l.lines.length }),
    actions: (ctx) => ({
      run() {
        if (ctx.local().running) return
        const runs = ctx.local().runs + 1
        const out = (ctx.props().output ?? []).map((x) => ({ ...x, id: `${x.id}-${runs}` }))
        ctx.update({ lines: out, runs, running: true })
        ctx.emit('run', { runs })
        clearTimeout(timer)
        timer = setTimeout(() => ctx.update({ running: false }), 400 + out.length * 450)
      },
    }),
    mount: () => () => clearTimeout(timer),
  })
}
