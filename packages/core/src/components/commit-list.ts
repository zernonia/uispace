// Commits by day on a branch line: each with its check status, a copyable short hash, and a
// body that unfolds.
import { copyText } from '../copy'
import { define } from '../define'

export interface Commit { id: string; sha: string; message: string; body?: string; author: string; time: string; day: string; checks?: 'pass' | 'fail' | 'running'; /** A photo of the author. */ avatar?: string }
type Options = { commits: Commit[]; branch?: string; onCopy?: (e: { sha: string }) => void }

export function createCommitList(options: Options) {
  let t: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['commits', 'branch'],
    defaults: { branch: 'main' },
    local: { open: [] as string[], copied: '', failed: '' },
    view: (p, l) => {
      type Row = Commit & { i: number; short: string; body: string; hasBody: boolean; open: boolean; copied: boolean; copyLabel: string; checks: NonNullable<Commit['checks']>; checksText: string; initials: string }
      const days: { id: string; label: string; commits: Row[] }[] = []
      ;(p.commits ?? []).forEach((c, i) => {
        let d = days.find((x) => x.label === c.day)
        if (!d) days.push((d = { id: c.day, label: c.day, commits: [] }))
        d.commits.push({ ...c, i, short: c.sha.slice(0, 7), body: c.body ?? '', hasBody: !!c.body, open: l.open.includes(c.id), copied: l.copied === c.sha, copyLabel: l.copied === c.sha ? 'Copied' : l.failed === c.sha ? 'Copy failed' : c.sha.slice(0, 7), checks: c.checks ?? 'pass',
          checksText: c.checks === 'fail' ? 'Checks failed' : c.checks === 'running' ? 'Checks running' : 'Checks passed', initials: c.author.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() })
      })
      return { branch: p.branch ?? 'main', days, count: `${(p.commits ?? []).length} commits` }
    },
    actions: (ctx) => ({
      toggle(id: string) {
        const o = ctx.local().open
        ctx.update({ open: o.includes(id) ? o.filter((x) => x !== id) : [...o, id] })
      },
      async copy(sha: string) {
        const ok = await copyText(sha)
        ctx.update({ copied: ok ? sha : '', failed: ok ? '' : sha })
        if (ok) ctx.emit('copy', { sha })
        clearTimeout(t)
        t = setTimeout(() => ctx.update({ copied: '', failed: '' }), 1400)
      },
    }),
    mount() { return () => clearTimeout(t) },
  })
}
