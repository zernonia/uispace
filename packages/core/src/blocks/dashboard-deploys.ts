// Deploys: the pipeline, the commits going out and the build log. When a deploy finishes (or
// fails), a line joins the log and the result shows in the pipeline's header.
import { define } from '../define'
import type { Stage } from '../components/deploy-pipeline'
import type { Commit } from '../components/commit-list'
import type { LogLine } from '../components/log-viewer'
export type { Stage, Commit, LogLine }

type Options = { heading?: string; subheading?: string; stages: Stage[]; commits: Commit[]; lines: LogLine[]; branch?: string; onFinish?: (e: { ok: boolean; stage?: string }) => void }

export function createDashboardDeploys(options: Options) {
  let n = 0
  const clock = () => new Date().toTimeString().slice(0, 8)
  return define(options, {
    props: ['heading', 'subheading', 'stages', 'commits', 'lines', 'branch'],
    defaults: { branch: 'main' },
    local: { lines: null as LogLine[] | null, result: '' as '' | 'ok' | 'fail', stage: '' },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      stages: p.stages ?? [],
      commits: p.commits ?? [],
      branch: p.branch ?? 'main',
      lines: l.lines ?? p.lines ?? [],
      result: l.result,
      resultText: l.result === 'ok' ? 'Live in production' : l.result === 'fail' ? `Failed at ${l.stage}` : 'Ready to deploy',
    }),
    actions: (ctx) => ({
      finish(ok: boolean, stage?: string) {
        const was = ctx.local().lines ?? ctx.props().lines ?? []
        const line: LogLine = ok
          ? { id: `deploy-${++n}`, time: clock(), level: 'info', text: `Deployed ${ctx.props().commits?.[0]?.sha ?? ''} to production`.trim() }
          : { id: `deploy-${++n}`, time: clock(), level: 'error', text: `Deploy stopped at ${stage ?? 'a stage'}` }
        ctx.update({ lines: [...was, line], result: ok ? 'ok' : 'fail', stage: stage ?? '' })
        ctx.emit('finish', { ok, stage })
      },
    }),
  })
}
