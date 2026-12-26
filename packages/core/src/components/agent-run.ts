// Agent run: a plan whose steps tick off as an agent works, sub-agents nested under the step that
// started them, and the messages waiting for it to finish.
import { define } from '../define'

export type AgentStepStatus = 'waiting' | 'running' | 'done' | 'failed' | 'skipped'
export interface AgentStep { id: string; title: string; status: AgentStepStatus; detail?: string; time?: string; steps?: AgentStep[] }
export interface AgentQueued { id: string; text: string }
type Options = { steps: AgentStep[]; heading?: string; queue?: AgentQueued[]; onStop?: (e: object) => void; onUnqueue?: (e: { id: string }) => void }

const leaves = (steps: AgentStep[]): AgentStep[] => steps.flatMap((s) => (s.steps?.length ? leaves(s.steps) : [s]))
const over = (s: AgentStep) => s.status === 'done' || s.status === 'failed' || s.status === 'skipped'

export function createAgentRun(options: Options) {
  return define(options, {
    props: ['steps', 'heading', 'queue'],
    local: { folds: {} as Record<string, boolean> },
    view(p, l) {
      const rows: { id: string; title: string; status: string; word: string; detail: string; time: string; depth: number; parent: boolean; open: boolean; shut: boolean; count: string }[] = []
      const walk = (steps: AgentStep[], depth: number, hidden: boolean) => {
        for (const s of steps) {
          const parent = !!s.steps?.length
          // A sub-agent's steps show while it works, and fold away when it is done.
          const open = l.folds[s.id] ?? s.status === 'running'
          const all = parent ? leaves(s.steps!) : []
          rows.push({ id: s.id, title: s.title, status: s.status, word: s.status, detail: s.detail ?? '', time: s.time ?? '', depth, parent, open, shut: hidden, count: parent ? `${all.filter(over).length}/${all.length}` : '' })
          if (parent) walk(s.steps!, depth + 1, hidden || !open)
        }
      }
      const steps = p.steps ?? []
      walk(steps, 0, false)
      const all = leaves(steps)
      const done = all.filter(over).length
      const running = all.some((s) => s.status === 'running')
      return {
        heading: p.heading ?? 'Plan',
        rows,
        running,
        done,
        total: all.length,
        part: all.length ? done / all.length : 0,
        summary: done === all.length && all.length ? (all.some((s) => s.status === 'failed') ? 'Finished with errors' : 'All done') : `${done} of ${all.length}`,
        now: all.find((s) => s.status === 'running')?.title ?? '',
        queue: (p.queue ?? []).map((q, i) => ({ ...q, i })),
        queued: `${p.queue?.length ?? 0} queued`,
      }
    },
    actions: (ctx) => ({
      /** Show or fold the steps inside a step: pass its id. */
      toggle(id: string) {
        const find = (steps: AgentStep[]): AgentStep | undefined => { for (const s of steps) { const f = s.id === id ? s : find(s.steps ?? []); if (f) return f } }
        const { folds } = ctx.local()
        ctx.update({ folds: { ...folds, [id]: !(folds[id] ?? find(ctx.props().steps)?.status === 'running') } })
      },
      stop() { ctx.emit('stop', {}) },
      /** Take a waiting message out of the queue: pass its id. */
      unqueue(id: string) { ctx.emit('unqueue', { id }) },
    }),
  })
}
