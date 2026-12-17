// A JSON tree: objects and arrays fold and unfold with a turning caret, values are coloured by
// type, and a folded node shows a preview of what is inside. The rows are a UI SDK Tree, flat in
// the page: the tree gets the whole hierarchy as `items`, so arrow keys, Home/End, typeahead and
// aria-level/setsize come from it. A closing bracket is drawn after the last row inside its
// branch (`after`), so every row is a tree item.
import { define } from '../define'

type Options = { data: unknown; expand?: number; label?: string }
type Close = { id: string; depth: number; value: string; comma: boolean }
type Row = { id: string; path: string; depth: number; key: string; type: string; value: string; open: boolean; branch: boolean; comma: boolean; i: number; after: Close[] }
/** UI SDK's TreeItemData: what the tree knows of every node, folded or not. */
export type JsonTreeItem = { value: string; label: string; children?: JsonTreeItem[] }

const preview = (v: unknown) => Array.isArray(v) ? `[${v.length}]` : `{${Object.keys(v as object).length}}`
const isBranch = (v: unknown): v is object => v !== null && typeof v === 'object'
const entriesOf = (v: object) => Array.isArray(v) ? v.map((x, i) => [String(i), x] as const) : Object.entries(v)
const show = (v: unknown) => isBranch(v) ? preview(v) : typeof v === 'string' ? JSON.stringify(v) : String(v)

export function createJsonViewer(options: Options) {
  // The hierarchy and the open list keep their identity while nothing changes, so a framework
  // doesn't hand the tree a new array on every render.
  let items: { key: unknown[]; list: JsonTreeItem[] } | undefined
  let open: string[] = []
  const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i])
  return define(options, {
    props: ['data', 'expand', 'label'],
    defaults: { expand: 1, label: 'root' },
    // What the reader opened, for this data and depth (a new `data` or `expand` starts over).
    local: { opened: null as string[] | null, for: [] as unknown[] },
    view: (p, l) => {
      const root = p.label ?? 'root'
      const key = [p.data, p.expand, root]
      const mine = l.opened && l.for.length === 3 && l.for.every((x, i) => x === key[i])
      const isOpen = (path: string, depth: number) => (mine ? l.opened!.includes(path) : depth < (p.expand ?? 1))
      // Every branch, shown or not, so the tree knows the whole shape.
      const expanded: string[] = []
      const item = (v: unknown, key: string, path: string, depth: number): JsonTreeItem => {
        const label = key ? `${key}: ${show(v)}` : show(v)
        if (!isBranch(v)) return { value: path, label }
        if (isOpen(path, depth)) expanded.push(path)
        return { value: path, label, children: entriesOf(v).map(([k, x]) => item(x, Array.isArray(v) ? '' : k, `${path}.${k}`, depth + 1)) }
      }
      const list = [item(p.data, '', root, 0)]
      if (!items || !items.key.every((x, i) => x === key[i])) items = { key, list }
      if (!same(open, expanded)) open = expanded
      const rows: Row[] = []
      const walk = (v: unknown, key: string, path: string, depth: number, last: boolean) => {
        const branch = isBranch(v)
        const opened = branch && open.includes(path)
        const type = v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v
        rows.push({
          id: path, path, depth, key, type, branch, open: opened, comma: !last && !(branch && opened), i: rows.length, after: [],
          value: branch && opened ? (Array.isArray(v) ? '[' : '{') : show(v),
        })
        if (branch && opened) {
          const entries = entriesOf(v)
          entries.forEach(([k, x], i) => walk(x, Array.isArray(v) ? '' : k, `${path}.${k}`, depth + 1, i === entries.length - 1))
          rows[rows.length - 1].after.push({ id: `${path}/`, depth, comma: !last, value: Array.isArray(v) ? ']' : '}' })
        }
      }
      walk(p.data, '', root, 0, true)
      return { rows, items: items.list, expanded: open }
    },
    actions: ({ props, update }) => {
      const key = () => [props().data, props().expand, props().label ?? 'root']
      const setExpanded = (paths: string[]) => update({ opened: [...(paths ?? [])], for: key() })
      return {
        /** The tree's expandedChange: the open branches, by path. */
        setExpanded,
        toggle(path: string) {
          setExpanded(open.includes(path) ? open.filter((x) => x !== path) : [...open, path])
        },
      }
    },
  })
}
