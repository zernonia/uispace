// File tree: folders and files, folders open and close with a smooth height change. Arrow
// keys move, Right/Left open/close, Enter picks a file.
import { store } from '../store'

export interface FileNode { id: string; name: string; children?: FileNode[] }
export interface FileRow { id: string; name: string; depth: number; folder: boolean; open: boolean; selected: boolean; ext: string; tabindex: number; parent: string | null }

export function createFileTree(options: { items: FileNode[]; open?: string[]; selected?: string; onSelect?: (e: { id: string; path: string }) => void }) {
  let opts = options
  let items = options.items ?? []
  const open = new Set(options.open ?? [])
  let selected = options.selected ?? null
  let focus: string | null = selected ?? items[0]?.id ?? null
  let root: HTMLElement | undefined
  const paths = new Map<string, string>()
  const rows = () => {
    const out: FileRow[] = []
    const walk = (list: FileNode[], depth: number, parent: string | null, path: string) => {
      const sorted = [...list].sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.name.localeCompare(b.name))
      for (const n of sorted) {
        const p = path ? `${path}/${n.name}` : n.name
        paths.set(n.id, p)
        const folder = !!n.children
        out.push({ id: n.id, name: n.name, depth, folder, open: folder && open.has(n.id), selected: n.id === selected, ext: folder ? '' : (n.name.split('.').pop() ?? ''), tabindex: n.id === focus ? 0 : -1, parent })
        if (folder && open.has(n.id)) walk(n.children!, depth + 1, n.id, p)
      }
    }
    walk(items, 0, null, '')
    return out
  }
  const s = store({ rows: rows() })
  const update = () => s.set({ rows: rows() })
  const focusRow = (id: string) => {
    focus = id
    update()
    requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-slot="file-tree-row"][data-id="${CSS.escape(id)}"]`)?.focus())
  }
  const toggle = (id: string) => {
    if (open.has(id)) open.delete(id)
    else open.add(id)
    focus = id
    update()
  }
  const onKey = (e: KeyboardEvent) => {
    const list = s.getState().rows
    const at = list.findIndex((r) => r.id === focus)
    const row = list[at]
    if (!row) return
    if (e.key === 'ArrowDown') focusRow(list[Math.min(list.length - 1, at + 1)].id)
    else if (e.key === 'ArrowUp') focusRow(list[Math.max(0, at - 1)].id)
    else if (e.key === 'ArrowRight') {
      if (row.folder && !row.open) toggle(row.id)
      else if (row.folder) focusRow(list[at + 1]?.id ?? row.id)
    } else if (e.key === 'ArrowLeft') {
      if (row.folder && row.open) toggle(row.id)
      else if (row.parent) focusRow(row.parent)
    } else if (e.key === 'Enter' || e.key === ' ') choose(row.id)
    else return
    e.preventDefault()
  }
  const choose = (id: string) => {
    const row = s.getState().rows.find((r) => r.id === id)
    if (!row) return
    if (row.folder) return toggle(id)
    selected = id
    focus = id
    update()
    opts.onSelect?.({ id, path: paths.get(id) ?? row.name })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('keydown', onKey)
    },
    setOptions(next: { onSelect?: (e: { id: string; path: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: FileNode[]) {
      items = next ?? []
      update()
    },
    choose,
    destroy() {
      root?.removeEventListener('keydown', onKey)
    },
  }
}
