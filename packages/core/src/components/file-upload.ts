// A drop zone: drag files over it (it lifts and glows), drop or browse, and each file uploads
// with its own progress bar, ending in a tick. Pass `upload` to send them for real.
import { define } from '../define'

export interface UploadFile { id: string; name: string; size: string; progress: number; status: 'uploading' | 'done' | 'error' }
type Options = { accept?: string; maxMb?: number; hint?: string; upload?: (file: File, progress: (p: number) => void) => Promise<void>; onUpload?: (e: { name: string }) => void }

const size = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`)
let n = 0

export function createFileUpload(options: Options) {
  let input: HTMLInputElement | null = null
  const timers = new Set<ReturnType<typeof setInterval>>()
  return define(options, {
    props: ['accept', 'maxMb', 'hint'],
    defaults: { maxMb: 10 },
    local: { files: [] as UploadFile[], over: false },
    view: (p, l) => ({
      accept: p.accept ?? '',
      hint: p.hint ?? `Up to ${p.maxMb ?? 10} MB each`,
      over: l.over,
      files: l.files.map((f, i) => ({ ...f, i, pct: `${Math.round(f.progress * 100)}%`, note: f.status === 'done' ? 'Uploaded' : f.status === 'error' ? 'Too large' : `${Math.round(f.progress * 100)}%` })),
      any: l.files.length > 0,
    }),
    actions: (ctx) => ({
      browse() {
        input?.click()
      },
      remove(id: string) {
        ctx.update({ files: ctx.local().files.filter((f) => f.id !== id) })
      },
      add(list: FileList | File[]) {
        for (const file of Array.from(list)) {
          const id = `f${++n}`
          const tooBig = file.size > (ctx.props().maxMb ?? 10) * 1e6
          const entry: UploadFile = { id, name: file.name, size: size(file.size), progress: tooBig ? 1 : 0, status: tooBig ? 'error' : 'uploading' }
          ctx.update({ files: [...ctx.local().files, entry] })
          if (tooBig) continue
          const set = (progress: number, status: UploadFile['status'] = 'uploading') =>
            ctx.update({ files: ctx.local().files.map((f) => (f.id === id ? { ...f, progress, status } : f)) })
          const finish = () => {
            set(1, 'done')
            ctx.emit('upload', { name: file.name })
          }
          const up = ctx.props().upload
          if (up) up(file, (p) => set(Math.min(0.99, p))).then(finish, () => set(1, 'error'))
          else {
            // No uploader given: a believable stand-in that speeds up and eases at the end.
            let p = 0
            const t = setInterval(() => {
              p = Math.min(1, p + 0.06 + Math.random() * 0.1)
              if (p >= 1) {
                clearInterval(t)
                timers.delete(t)
                finish()
              } else set(p)
            }, 120)
            timers.add(t)
          }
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
        timers.forEach(clearInterval)
      }
    },
  })
}
