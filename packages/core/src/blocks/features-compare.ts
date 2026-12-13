// You against the usual way: a two-column comparison whose ticks and crosses land row by row as it
// scrolls in, with a switch to show only the rows where the two differ.
import { define } from '../define'

export interface CompareRow { id: string; label: string; us: boolean | string; them: boolean | string }
type Options = { heading: string; subheading?: string; us?: string; them?: string; rows: CompareRow[] }
const cell = (v: boolean | string) => ({ yes: v === true, no: v === false, text: typeof v === 'string' ? v : '', label: v === true ? 'Yes' : v === false ? 'No' : String(v) })

export function createFeaturesCompare(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'us', 'them', 'rows'],
    defaults: { subheading: '', us: 'uispace', them: 'Others' },
    local: { diff: false },
    reveal: 0.25,
    view: (p, l) => {
      const all = (p.rows ?? []).map((r) => ({ ...r, same: r.us === r.them }))
      const rows = (l.diff ? all.filter((r) => !r.same) : all).map((r, i) => ({ id: r.id, label: r.label, i, us: cell(r.us), them: cell(r.them) }))
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', us: p.us ?? '', them: p.them ?? '', rows, diff: l.diff, hidden: all.length - rows.length }
    },
    actions: (ctx) => ({
      toggle() {
        ctx.update({ diff: !ctx.local().diff })
      },
    }),
  })
}
