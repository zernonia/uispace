// An incident in progress: its status and stage, the responders, and a timeline; Post update
// moves it a stage on and logs it, until it is resolved.
import { define } from '../define'
import type { Step } from '../components/steps'
import type { LogLine } from '../components/log-viewer'
import type { Avatar } from '../components/avatar-stack'
import type { StatusKind } from '../components/status'
export type { Step, LogLine, Avatar }

type Options = { heading?: string; subheading?: string; title: string; steps: Step[]; current?: number; lines: LogLine[]; responders: Avatar[]; updates?: string[]; onResolve?: (e: { title: string }) => void }

export function createDevIncident(options: Options) {
  const clock = () => new Date().toTimeString().slice(0, 8)
  return define(options, {
    props: ['heading', 'subheading', 'title', 'steps', 'current', 'lines', 'responders', 'updates'],
    defaults: { current: 0, updates: [] },
    local: { current: null as number | null, lines: null as LogLine[] | null },
    reveal: 0.15,
    view: (p, l) => {
      const steps = p.steps ?? []
      const current = Math.min(steps.length - 1, l.current ?? p.current ?? 0)
      const resolved = current >= steps.length - 1
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        title: p.title ?? '',
        steps,
        current,
        lines: l.lines ?? p.lines ?? [],
        responders: p.responders ?? [],
        resolved,
        status: (resolved ? 'online' : current === 0 ? 'offline' : 'degraded') as StatusKind,
        statusLabel: steps[current]?.label ?? '',
        nextLabel: resolved ? 'Resolved' : `Move to ${steps[current + 1]?.label ?? ''}`,
      }
    },
    actions: (ctx) => ({
      next() {
        const steps = ctx.props().steps ?? []
        const at = ctx.local().current ?? ctx.props().current ?? 0
        if (at >= steps.length - 1) return
        const current = at + 1
        const text = ctx.props().updates?.[current - 1] ?? `Status changed to ${steps[current].label}`
        const lines = [...(ctx.local().lines ?? ctx.props().lines ?? []), { id: `update-${current}`, time: clock(), level: current === steps.length - 1 ? 'info' : 'warn', text } as LogLine]
        ctx.update({ current, lines })
        if (current === steps.length - 1) ctx.emit('resolve', { title: ctx.props().title })
      },
    }),
  })
}
