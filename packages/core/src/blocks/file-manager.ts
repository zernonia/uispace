// A file manager: the tree, details of the file picked, and an upload area whose files join an
// Uploads folder in the tree.
import { define } from '../define'
import type { FileNode } from '../components/file-tree'
export type { FileNode }

type Options = { heading?: string; subheading?: string; files: FileNode[]; onUpload?: (e: { name: string }) => void; onOpen?: (e: { id: string; path: string }) => void }

export function createFileManager(options: Options) {
  let n = 0
  let memo = { key: '', details: [] as { id: string; label: string; value: string; copyable?: boolean }[] }
  return define(options, {
    props: ['heading', 'subheading', 'files'],
    local: { files: null as FileNode[] | null, id: '', path: '' },
    reveal: 0.15,
    view: (p, l) => {
      const files = l.files ?? p.files ?? []
      const key = `${l.id}|${l.path}`
      if (memo.key !== key) {
        const name = l.path.split('/').pop() ?? ''
        const ext = name.includes('.') ? name.split('.').pop()!.toUpperCase() : 'Folder'
        memo = { key, details: l.id ? [
          { id: 'name', label: 'Name', value: name },
          { id: 'kind', label: 'Kind', value: ext === 'Folder' ? 'Folder' : `${ext} file` },
          { id: 'path', label: 'Path', value: l.path, copyable: true },
        ] : [] }
      }
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', files, details: memo.details, picked: !!l.id, count: `${countFiles(files)} files` }
    },
    actions: (ctx) => ({
      select(id: string, path: string) {
        ctx.update({ id, path })
        ctx.emit('open', { id, path })
      },
      upload(name: string) {
        const files = ctx.local().files ?? ctx.props().files ?? []
        const file = { id: `upload-${++n}`, name }
        const has = files.find((f) => f.id === 'uploads')
        const next = has
          ? files.map((f) => (f.id === 'uploads' ? { ...f, children: [...(f.children ?? []), file] } : f))
          : [...files, { id: 'uploads', name: 'Uploads', children: [file] }]
        ctx.update({ files: next, id: file.id, path: `Uploads/${name}` })
        ctx.emit('upload', { name })
      },
    }),
  })
}
const countFiles = (nodes: FileNode[]): number => nodes.reduce((a, n) => a + (n.children ? countFiles(n.children) : 1), 0)
