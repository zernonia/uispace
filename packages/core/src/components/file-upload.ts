// A drop zone: drag files over it (it lifts and glows), drop or browse, and each file goes up with its
// own progress bar, ending in a tick. `send` is what sends them (`postFile`, `putFile`, `tusFile` from
// media upload, or your own); without it the files are only listed, and `add` hands each one over.
import { define } from '../define'
import { accepts, kindOf } from './accepts'
import type { SendFile } from './media-send'
export type { SendFile }

export interface UploadFile { id: string; name: string; size: string; progress: number; status: 'ready' | 'uploading' | 'done' | 'error'; /** Why it was refused or failed. */ note?: string }
type Options = {
  accept?: string
  maxMb?: number
  hint?: string
  send?: SendFile
  /** The same as `send`, with the progress alone: `upload(file, progress)`. */
  upload?: (file: File, progress: (p: number) => void) => Promise<unknown>
  onAdd?: (e: { file: File }) => void
  onUpload?: (e: { name: string; file: File; result: unknown }) => void
}

const size = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`)
let n = 0

export function createFileUpload(options: Options) {
  let input: HTMLInputElement | null = null
  const going = new Map<string, AbortController>()
  const stop = (id: string) => { const c = going.get(id); going.delete(id); c?.abort() }
  return define(options, {
    props: ['accept', 'maxMb', 'hint', 'send'],
    defaults: { maxMb: 10 },
    local: { files: [] as UploadFile[], over: false },
    view: (p, l) => ({
      accept: p.accept ?? '',
      hint: p.hint ?? `Up to ${p.maxMb ?? 10} MB each`,
      over: l.over,
      files: l.files.map((f, i) => ({ ...f, i, pct: `${Math.round(f.progress * 100)}%`, note: f.note ?? (f.status === 'done' ? 'Uploaded' : f.status === 'ready' ? 'Added' : `${Math.round(f.progress * 100)}%`) })),
      any: l.files.length > 0,
    }),
    actions: (ctx) => ({
      browse() {
        input?.click()
      },
      remove(id: string) {
        stop(id)
        ctx.update({ files: ctx.local().files.filter((f) => f.id !== id) })
      },
      add(list: FileList | File[]) {
        for (const file of Array.from(list)) {
          const p = ctx.props(), id = `f${++n}`
          const send: SendFile | undefined = p.send ?? (p.upload && ((f, { progress }) => p.upload!(f, progress)))
          // The browser's own check only covers its dialog: a drop can bring anything.
          const note = file.size > (p.maxMb ?? 10) * 1e6 ? 'Too large' : accepts(p.accept, { name: file.name, type: kindOf(file) }) ? undefined : 'Not a kind of file that goes here'
          ctx.update({ files: [...ctx.local().files, { id, name: file.name, size: size(file.size), progress: note ? 1 : 0, status: note ? 'error' : send ? 'uploading' : 'ready', note }] })
          if (note) continue
          ctx.emit('add', { file })
          if (!send) continue
          const c = new AbortController(), mine = () => going.get(id) === c
          going.set(id, c)
          const put = (next: Partial<UploadFile>) => ctx.update({ files: ctx.local().files.map((f) => (f.id === id ? { ...f, ...next } : f)) })
          const run = async () => send(file, { id, signal: c.signal, progress: (v) => { if (mine()) put({ progress: Math.min(0.99, Math.max(0, v || 0)) }) } })
          run().then((result) => {
            if (!mine()) return
            going.delete(id)
            put({ progress: 1, status: 'done' })
            ctx.emit('upload', { name: file.name, file, result })
          }, (err: unknown) => {
            if (!mine()) return
            going.delete(id)
            put({ progress: 1, status: 'error', note: err instanceof Error && err.message ? err.message : 'Upload failed' })
          })
        }
      },
    }),
    mount(el, ctx, actions) {
      if (!el) return
      input = el.querySelector<HTMLInputElement>('[data-slot=file-upload-input]')
      // Listeners sit on the root: a drop counts over the dropzone, or anywhere inside when there
      // is no dropzone (parts can leave it out).
      const inZone = (e: Event) => {
        const zone = el.querySelector('[data-slot=file-upload-zone]')
        return !zone || zone.contains(e.target as Node)
      }
      let depth = 0
      const add = (files: FileList | null | undefined) => { if (files?.length) actions.add(files) }
      const enter = (e: DragEvent) => { if (!inZone(e)) return; e.preventDefault(); depth++; ctx.update({ over: true }) }
      const over = (e: DragEvent) => { if (inZone(e)) e.preventDefault() }
      const leave = (e: DragEvent) => { if (!inZone(e)) return; depth = Math.max(0, depth - 1); if (!depth) ctx.update({ over: false }) }
      const drop = (e: DragEvent) => { if (!inZone(e)) return; e.preventDefault(); depth = 0; ctx.update({ over: false }); add(e.dataTransfer?.files) }
      const change = (e: Event) => {
        if (e.target !== input) return
        add(input?.files)
        if (input) input.value = ''
      }
      el.addEventListener('dragenter', enter)
      el.addEventListener('dragover', over)
      el.addEventListener('dragleave', leave)
      el.addEventListener('drop', drop)
      el.addEventListener('change', change)
      return () => {
        el.removeEventListener('dragenter', enter)
        el.removeEventListener('dragover', over)
        el.removeEventListener('dragleave', leave)
        el.removeEventListener('drop', drop)
        el.removeEventListener('change', change)
        for (const id of [...going.keys()]) stop(id)
      }
    },
  })
}
