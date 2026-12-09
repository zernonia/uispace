// A code diff: removed and added lines side by side or in one column, long unchanged runs folded
// into a "show N lines" bar that opens in place.
import { define } from '../define'

type Options = { original: string; changed: string; file?: string; mode?: 'unified' | 'split'; context?: number }
type Op = { kind: 'same' | 'add' | 'del'; text: string; a?: number; b?: number }

/** Line diff by longest common subsequence (fine for the few hundred lines a review shows). */
function diff(a: string[], b: string[]): Op[] {
  const n = a.length, m = b.length
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const out: Op[] = []
  let i = 0, j = 0
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { out.push({ kind: 'same', text: a[i], a: ++i, b: ++j }) }
    else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) { out.push({ kind: 'add', text: b[j], b: ++j }) }
    else { out.push({ kind: 'del', text: a[i], a: ++i }) }
  }
  return out
}

export function createDiffViewer(options: Options) {
  return define(options, {
    props: ['original', 'changed', 'file', 'mode', 'context'],
    defaults: { mode: 'unified', context: 2, file: '' },
    local: { mode: '' as '' | 'unified' | 'split', opened: [] as number[] },
    view: (p, l) => {
      const ops = diff((p.original ?? '').split('\n'), (p.changed ?? '').split('\n'))
      const ctxN = p.context ?? 2
      const near = ops.map((_, i) => ops.slice(Math.max(0, i - ctxN), i + ctxN + 1).some((o) => o.kind !== 'same'))
      type Row = { id: string; kind: string; a: string; b: string; text: string; sign: string; fold: boolean; count: number; at: number; left: string; right: string; leftKind: string; rightKind: string }
      const rows: Row[] = []
      for (let i = 0; i < ops.length; ) {
        if (!near[i] && !l.opened.includes(i)) {
          let j = i
          while (j < ops.length && !near[j]) j++
          if (j - i > 1) {
            rows.push({ id: `f${i}`, kind: 'fold', a: '', b: '', text: `Show ${j - i} unchanged lines`, sign: '', fold: true, count: j - i, at: i, left: '', right: '', leftKind: '', rightKind: '' })
            i = j
            continue
          }
        }
        const o = ops[i]
        rows.push({ id: `l${i}`, kind: o.kind, a: o.a ? String(o.a) : '', b: o.b ? String(o.b) : '', text: o.text, sign: o.kind === 'add' ? '+' : o.kind === 'del' ? '−' : '', fold: false, count: 0, at: i, left: o.kind === 'add' ? '' : o.text, right: o.kind === 'del' ? '' : o.text, leftKind: o.kind === 'add' ? 'empty' : o.kind, rightKind: o.kind === 'del' ? 'empty' : o.kind })
        i++
      }
      // In split view, a removed line sits beside the added line that replaced it.
      const split: Row[] = []
      for (let k = 0; k < rows.length; k++) {
        const r = rows[k], next = rows[k + 1]
        if (r.kind === 'del' && next?.kind === 'add') { split.push({ ...r, id: `${r.id}${next.id}`, b: next.b, right: next.text, rightKind: 'add' }); k++ }
        else split.push(r)
      }
      const mode = l.mode || p.mode || 'unified'
      return {
        file: p.file ?? '', unified: mode === 'unified', split: mode === 'split',
        rows: mode === 'split' ? split : rows,
        added: `+${ops.filter((o) => o.kind === 'add').length}`, removed: `−${ops.filter((o) => o.kind === 'del').length}`,
      }
    },
    actions: ({ local, update, props }) => ({
      setModeTo(mode: 'unified' | 'split') {
        update({ mode })
      },
      unfold(at: number) {
        const ops = diff((props().original ?? '').split('\n'), (props().changed ?? '').split('\n'))
        const add: number[] = []
        for (let i = at; i < ops.length && ops[i].kind === 'same'; i++) add.push(i)
        update({ opened: [...local().opened, ...add] })
      },
    }),
  })
}
