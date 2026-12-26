// Tool call: what a model wants to run, with what, and what came back. While it waits for a yes
// it is open, with the choices in reach; once it is running or done it folds to one line.
import { define } from '../define'

export type ToolCallStatus = 'approval' | 'running' | 'done' | 'failed' | 'denied'
type Options = {
  name: string
  status: ToolCallStatus
  summary?: string
  input?: Record<string, unknown>
  output?: string
  duration?: number
  allowAlways?: boolean
  onApprove?: (e: { always: boolean }) => void
  onDeny?: (e: object) => void
}
const WORDS: Record<ToolCallStatus, string> = { approval: 'Needs your OK', running: 'Running', done: 'Done', failed: 'Failed', denied: 'Denied' }

export function createToolCall(options: Options) {
  const c = define(options, {
    props: ['name', 'status', 'summary', 'input', 'output', 'duration', 'allowAlways'],
    defaults: { status: 'running' as ToolCallStatus },
    // Null: open by its status. A press decides from then on, until the status changes.
    local: { open: null as boolean | null },
    view(p, l) {
      const open = l.open ?? (p.status === 'approval' || p.status === 'failed')
      const secs = p.duration === undefined ? '' : p.duration < 10 ? `${p.duration.toFixed(1)}s` : `${Math.round(p.duration)}s`
      return {
        name: p.name,
        summary: p.summary ?? '',
        status: p.status as string,
        word: WORDS[p.status],
        time: p.status === 'done' || p.status === 'failed' ? secs : '',
        open,
        ask: p.status === 'approval',
        always: p.allowAlways !== false,
        rows: Object.entries(p.input ?? {}).map(([key, v]) => ({ key, value: typeof v === 'string' ? v : JSON.stringify(v, null, 1) })),
        output: p.status === 'done' || p.status === 'failed' ? (p.output ?? '') : '',
      }
    },
    actions: (ctx) => ({
      toggle() { ctx.update({ open: !(ctx.local().open ?? (ctx.props().status === 'approval' || ctx.props().status === 'failed')) }) },
      /** Let it run, once or from now on. */
      approve(always = false) { if (ctx.props().status === 'approval') ctx.emit('approve', { always }) },
      deny() { if (ctx.props().status === 'approval') ctx.emit('deny', {}) },
      /** Forget a press on the header: open or folded by its status again. */
      follow() { ctx.update({ open: null }) },
    }),
  })
  return {
    ...c,
    setStatus(status: ToolCallStatus) {
      const changed = status !== c.getState().status
      c.setStatus(status)
      if (changed) c.follow()
    },
  }
}
