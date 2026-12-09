// A JSON tree: objects and arrays fold and unfold with a turning caret, values are coloured by
// type, and a folded node shows a preview of what is inside.
import { define } from '../define'

type Options = { data: unknown; expand?: number; label?: string }
type Row = { id: string; path: string; depth: number; key: string; type: string; value: string; open: boolean; branch: boolean; close: boolean; comma: boolean; i: number }

const preview = (v: unknown) => Array.isArray(v) ? `[${v.length}]` : `{${Object.keys(v as object).length}}`

export function createJsonViewer(options: Options) {
  return define(options, {
    props: ['data', 'expand', 'label'],
    defaults: { expand: 1, label: 'root' },
    local: { toggled: [] as string[] },
    view: (p, l) => {
      const rows: Row[] = []
      const isOpen = (path: string, depth: number) => (depth < (p.expand ?? 1)) !== l.toggled.includes(path)
      const walk = (v: unknown, key: string, path: string, depth: number, last: boolean) => {
        const branch = v !== null && typeof v === 'object'
        const open = branch && isOpen(path, depth)
        const type = v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v
        rows.push({
          id: path, path, depth, key, type, branch, open, close: false, comma: !last && !(branch && open), i: rows.length,
          value: branch ? (open ? (Array.isArray(v) ? '[' : '{') : preview(v)) : type === 'string' ? JSON.stringify(v) : String(v),
        })
        if (branch && open) {
          const entries = Array.isArray(v) ? v.map((x, i) => [String(i), x] as const) : Object.entries(v as object)
          entries.forEach(([k, x], i) => walk(x, Array.isArray(v) ? '' : k, `${path}.${k}`, depth + 1, i === entries.length - 1))
          rows.push({ id: `${path}/`, path, depth, key: '', type: 'close', branch: false, open: false, close: true, comma: !last, value: Array.isArray(v) ? ']' : '}', i: rows.length })
        }
      }
      walk(p.data, '', p.label ?? 'root', 0, true)
      return { rows }
    },
    actions: ({ local, update }) => ({
      toggle(path: string) {
        const t = local().toggled
        update({ toggled: t.includes(path) ? t.filter((x) => x !== path) : [...t, path] })
      },
    }),
  })
}
