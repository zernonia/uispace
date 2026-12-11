// A code review: the diff, the commits in the change, and Approve or Request changes, which marks
// the review and says so.
import { define } from '../define'
import type { Commit } from '../components/commit-list'
export type { Commit }

type Verdict = 'approved' | 'changes'
type Options = { heading?: string; subheading?: string; original: string; changed: string; file?: string; commits: Commit[]; onReview?: (e: { verdict: Verdict }) => void }

export function createDevReview(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'original', 'changed', 'file', 'commits'],
    defaults: { file: 'src/index.ts' },
    local: { verdict: '' as '' | Verdict },
    reveal: 0.15,
    view: (p, l) => {
      const add = (p.changed ?? '').split('\n').length
      const del = (p.original ?? '').split('\n').length
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        original: p.original ?? '',
        changed: p.changed ?? '',
        file: p.file ?? '',
        commits: p.commits ?? [],
        verdict: l.verdict,
        approved: l.verdict === 'approved',
        changes: l.verdict === 'changes',
        verdictText: l.verdict === 'approved' ? 'Approved — ready to merge' : l.verdict === 'changes' ? 'Changes requested' : `Review requested · ${p.commits?.length ?? 0} commits · ${del} → ${add} lines`,
      }
    },
    actions: (ctx) => ({
      review(verdict: Verdict) {
        ctx.update({ verdict })
        ctx.emit('review', { verdict })
      },
    }),
  })
}
