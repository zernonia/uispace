// A code explorer: a file tree beside the open file, with its path as a breadcrumb.
import { define } from '../define'
import type { FileNode } from '../components/file-tree'
export type { FileNode }

type Options = { heading?: string; subheading?: string; files: FileNode[]; contents: Record<string, string>; open?: string; onSelect?: (e: { id: string; path: string }) => void }

const find = (nodes: FileNode[], id: string, at: string[] = []): string[] | null => {
  for (const n of nodes) {
    if (n.id === id) return [...at, n.name]
    const sub = n.children && find(n.children, id, [...at, n.name])
    if (sub) return sub
  }
  return null
}
const firstFile = (nodes: FileNode[]): string => {
  for (const n of nodes) {
    if (!n.children) return n.id
    const f = firstFile(n.children)
    if (f) return f
  }
  return ''
}

export function createDevExplorer(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'files', 'contents', 'open'],
    local: { open: '' },
    reveal: 0.15,
    view: (p, l) => {
      const files = p.files ?? []
      const open = l.open || p.open || firstFile(files)
      const path = find(files, open) ?? []
      const name = path[path.length - 1] ?? ''
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        files,
        filename: name,
        crumbs: path.map((label, i) => ({ id: `${i}-${label}`, label })),
        code: p.contents?.[open] ?? `// ${name}\n`,
      }
    },
    actions: (ctx) => ({
      select(id: string, path: string) {
        if (!isLeaf(ctx.props().files ?? [], id)) return
        ctx.update({ open: id })
        ctx.emit('select', { id, path })
      },
    }),
  })
}
const isLeaf = (nodes: FileNode[], id: string): boolean => nodes.some((n) => (n.id === id ? !n.children : n.children ? isLeaf(n.children, id) : false))
