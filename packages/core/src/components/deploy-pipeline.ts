// A deploy pipeline: stages run one after another, each with a spinner and a running clock, the
// connector filling as it finishes; a stage can fail, and the run can be retried from there.
import { define } from '../define'

export interface Stage { id: string; name: string; seconds: number; fails?: boolean }
type Status = 'waiting' | 'running' | 'done' | 'failed'
type Options = { stages: Stage[]; speed?: number; onFinish?: (e: { ok: boolean; stage?: string }) => void }

export function createDeployPipeline(options: Options) {
  let timer: ReturnType<typeof setInterval> | undefined
  return define(options, {
    props: ['stages', 'speed'],
    defaults: { speed: 4 },
    local: { status: {} as Record<string, Status>, elapsed: {} as Record<string, number>, running: false, retried: [] as string[] },
    view: (p, l) => {
      const stages = (p.stages ?? []).map((s, i) => {
        const st = l.status[s.id] ?? 'waiting'
        const e = l.elapsed[s.id] ?? 0
        return { id: s.id, name: s.name, i, status: st, time: st === 'waiting' ? '' : `${e.toFixed(1)}s`, label: `${s.name}: ${st}` }
      })
      const failed = stages.find((s) => s.status === 'failed')
      const done = stages.length > 0 && stages.every((s) => s.status === 'done')
      const total = Object.values(l.elapsed).reduce((a, b) => a + b, 0)
      return {
        stages, running: l.running, failed: !!failed, done,
        summary: l.running ? 'Deploying…' : failed ? `Failed at ${failed.name}` : done ? `Deployed in ${total.toFixed(1)}s` : 'Ready to deploy',
        action: l.running ? 'Deploying…' : failed ? 'Retry' : done ? 'Deploy again' : 'Deploy',
      }
    },
    actions: (ctx) => {
      const step = () => {
        const p = ctx.props(), l = ctx.local()
        const stages = p.stages ?? []
        const cur = stages.find((s) => (l.status[s.id] ?? 'waiting') !== 'done')
        if (!cur) { clearInterval(timer); ctx.update({ running: false }); ctx.emit('finish', { ok: true }); return }
        const e = (l.elapsed[cur.id] ?? 0) + 0.1 * (p.speed ?? 4)
        const failNow = cur.fails && !l.retried.includes(cur.id) && e >= cur.seconds * 0.6
        if (failNow) {
          clearInterval(timer)
          ctx.update({ status: { ...l.status, [cur.id]: 'failed' }, elapsed: { ...l.elapsed, [cur.id]: e }, running: false })
          ctx.emit('finish', { ok: false, stage: cur.id })
          return
        }
        ctx.update({ status: { ...l.status, [cur.id]: e >= cur.seconds ? 'done' : 'running' }, elapsed: { ...l.elapsed, [cur.id]: Math.min(e, cur.seconds) } })
      }
      return {
        deploy() {
          if (ctx.local().running) return
          const l = ctx.local()
          const failed = Object.entries(l.status).find(([, s]) => s === 'failed')?.[0]
          if (failed) ctx.update({ status: { ...l.status, [failed]: 'running' }, elapsed: { ...l.elapsed, [failed]: 0 }, retried: [...l.retried, failed], running: true })
          else if (Object.keys(l.status).length && Object.values(l.status).every((s) => s === 'done')) ctx.update({ status: {}, elapsed: {}, running: true, retried: [] })
          else ctx.update({ running: true })
          clearInterval(timer)
          timer = setInterval(step, 100)
        },
      }
    },
    mount() { return () => clearInterval(timer) },
  })
}
