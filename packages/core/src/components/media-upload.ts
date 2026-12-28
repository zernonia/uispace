// Media upload: drop, choose or paste photos, films and papers. Each gets a picture at once, is checked,
// made smaller if you ask, and sent a few at a time with a ring for how far it is. It can be put in order,
// edited in the photo editor, stopped and tried again.
import { store } from '../store'
import { masonry } from './masonry'
import type { PhotoEdits, PhotoResult } from './photo-editor'

export type MediaStatus = 'ready' | 'waiting' | 'uploading' | 'done' | 'failed' | 'refused'
export interface MediaFile {
  id: string
  name: string
  /** In bytes. */
  size: number
  type: string
  /** A picture of it: the file itself for a photo, or an address for one already on your server. */
  url?: string
  status: MediaStatus
  /** Why it was refused or failed. */
  note?: string
  file?: File
  edits?: PhotoEdits
}
/** Sends one file. Call `progress` from 0 to 1, stop when `signal` says so, and throw if it fails. */
export type SendFile = (file: File, info: { id: string; progress: (p: number) => void; signal: AbortSignal }) => Promise<unknown>
type Options = {
  files?: MediaFile[]
  send?: SendFile
  accept?: string
  maxMb?: number
  maxFiles?: number
  minSide?: number
  shrinkTo?: number
  layout?: 'grid' | 'list'
  editable?: boolean
  manual?: boolean
  name?: string
  prompt?: string
  hint?: string
  onChange?: (e: { files: MediaFile[] }) => void
  onUploaded?: (e: { file: MediaFile; result: unknown }) => void
}
let made = 0
const ATONCE = 3

/** Bytes as people write them. */
export const fileSize = (b: number) => (b >= 1e9 ? `${(b / 1e9).toFixed(1)} GB` : b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`)
/** Whether a file fits an `accept` list: `image/*`, `.pdf`, `video/mp4`. */
export function accepts(accept: string | undefined, file: { name: string; type: string }): boolean {
  const list = (accept ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean)
  return !list.length || list.some((a) => (a.startsWith('.') ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a))
}
const isPhoto = (t: string) => /^image\/(jpeg|png|webp|avif|gif|bmp)$/.test(t)

export function createMediaUpload(options: Options) {
  let opts = options
  let files: MediaFile[] = options.files ?? []
  let root: HTMLElement | undefined
  let wall: ReturnType<typeof masonry> | undefined
  let nodes: MutationObserver | undefined
  let over = 0
  let near = false
  let editing = ''
  let held = ''
  let said = ''
  let stopHold: (() => void) | undefined
  let lastFocus: HTMLElement | null = null
  const progress = new Map<string, number>()
  const going = new Map<string, AbortController>()
  const urls = new Set<string>()
  const many = () => opts.maxFiles !== 1
  const full = () => files.filter((f) => f.status !== 'refused').length >= (opts.maxFiles ?? Infinity)
  const view = () => {
    const wait = files.filter((f) => f.status === 'ready').length, on = files.find((f) => f.id === editing)
    const notes = [opts.accept && opts.accept.split(',').map((x) => x.trim().replace(/^\.(\w+)$/, (_, e: string) => e.toUpperCase()).replace(/^image\/\*$/, 'photos').replace(/^video\/\*$/, 'films').replace(/^audio\/\*$/, 'sound').replace(/^.*\//, '')).join(', '), opts.maxMb && `up to ${opts.maxMb} MB each`].filter(Boolean).join(', ')
    return {
      accept: opts.accept ?? '', many: many(), over: over > 0, near, layout: opts.layout ?? 'grid', some: files.length > 0, full: full(), said, editing: !!on, editUrl: on?.url ?? '', edits: on?.edits, editName: on?.name ?? '', editLabel: `Edit ${on?.name ?? ''}`,
      prompt: opts.prompt ?? 'Drop photos or files here', hint: opts.hint ?? (notes ? notes[0].toUpperCase() + notes.slice(1) : ''),
      field: opts.name ?? '', editSize: opts.shrinkTo,
      start: opts.manual && opts.send && wait ? `Upload ${wait === 1 ? 'one file' : `${wait} files`}` : '',
      files: files.map((f, i) => {
        const p = progress.get(f.id) ?? 0, photo = isPhoto(f.type)
        const busy = f.status === 'uploading' || f.status === 'waiting', note = f.note ?? (f.status === 'uploading' ? `${Math.round(p * 100)}% of ${fileSize(f.size)}` : f.status === 'waiting' ? 'Waiting' : fileSize(f.size))
        return {
          id: f.id, name: f.name, said: `${f.name}, ${note}`, retryLabel: `Try ${f.name} again`, editLabel: `Edit ${f.name}`, removeLabel: `${busy ? 'Stop' : 'Remove'} ${f.name}`, note, busy, url: f.url ?? '', film: f.type.startsWith('video/') && !!f.url, photo: photo && !!f.url, kind: (f.name.split('.').pop() ?? '').slice(0, 4).toUpperCase(), status: f.status, p: p.toFixed(3), at: i + 1,
          canEdit: !!opts.editable && photo && !!f.url && !['refused', 'uploading', 'waiting'].includes(f.status), canRetry: f.status === 'failed',  held: f.id === held, movable: files.length > 1 && many(),
        }
      }),
    }
  }
  const s = store(view())
  const refresh = () => s.set(view())
  const tell = () => { fill(); opts.onChange?.({ files }) }
  const put = (id: string, next: Partial<MediaFile>) => { files = files.map((f) => (f.id === id ? { ...f, ...next } : f)) }
  const find = (id: string) => files.find((f) => f.id === id)
  const urlFor = (b: Blob) => { const u = URL.createObjectURL(b); urls.add(u); return u }
  const letGo = (url?: string) => { if (url && urls.delete(url)) URL.revokeObjectURL(url) }
  /** Keeps a real file input in step, so an ordinary form sends the files too. */
  const fill = () => {
    const input = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-value"]')
    if (!input || !opts.name || typeof DataTransfer === 'undefined') return
    const d = new DataTransfer()
    for (const f of files) if (f.file && f.status !== 'refused') d.items.add(f.file)
    input.files = d.files
  }

  const smaller = async (file: File): Promise<File> => {
    const max = opts.shrinkTo
    if (!max || !/^image\/(jpeg|png|webp)$/.test(file.type)) return file
    const bmp = await createImageBitmap(file).catch(() => null)
    if (!bmp) return file
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
    if (k === 1 && file.size < 400_000) { bmp.close(); return file }
    const c = document.createElement('canvas')
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
    const ctx = c.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(bmp, 0, 0, c.width, c.height)
    bmp.close()
    const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg', blob = await new Promise<Blob | null>((r) => c.toBlob(r, type, 0.86))
    // Some files are already as small as they get.
    return blob && blob.size < file.size ? new File([blob], type === 'image/jpeg' ? file.name.replace(/\.(jpe?g|webp)$/i, '.jpg') : file.name, { type }) : file
  }
  const queue = () => {
    if (!opts.send) return
    for (const f of files) {
      if (going.size >= ATONCE) return
      if (f.status !== 'waiting' || !f.file || going.has(f.id)) continue
      const stop = new AbortController(), { id } = f
      going.set(id, stop)
      progress.set(id, 0)
      put(id, { status: 'uploading' })
      const over = () => { going.delete(id); refresh(); tell(); queue() }
      opts.send(f.file, { id, signal: stop.signal, progress: (p) => { if (going.get(id) !== stop) return; progress.set(id, Math.max(0, Math.min(1, p))); refresh() } }).then((result) => {
        if (going.get(id) !== stop) return
        progress.set(id, 1)
        put(id, { status: 'done', note: undefined })
        said = `${f.name} uploaded`
        const now = find(id)
        over()
        if (now) opts.onUploaded?.({ file: now, result })
      }, (err: unknown) => {
        if (going.get(id) !== stop) return
        put(id, { status: 'failed', note: err instanceof Error && err.message ? err.message : 'That didn’t go through' })
        said = `${f.name} failed`
        over()
      })
    }
    refresh()
  }
  const check = async (file: File): Promise<string> => {
    if (!accepts(opts.accept, file)) return /\.\w{1,5}$/.test(file.name) ? `${file.name.split('.').pop()!.toUpperCase()} files don’t go here` : 'This kind of file doesn’t go here'
    if (opts.maxMb && file.size > opts.maxMb * 1e6) return `Over ${opts.maxMb} MB`
    if (opts.minSide && isPhoto(file.type)) { const b = await createImageBitmap(file).catch(() => null); if (b && Math.min(b.width, b.height) < opts.minSide) return `Too small: ${b.width} × ${b.height}`; b?.close() }
    return ''
  }
  const take = async (list: File[]) => {
    for (const file of many() ? list : list.slice(0, 1)) {
      if (!many()) for (const f of files) api.remove(f.id)
      if (full()) { said = `Only ${opts.maxFiles} files fit`; break }
      const id = `media-${Date.now().toString(36)}-${++made}`, type = file.type || (/\.(jpe?g)$/i.test(file.name) ? 'image/jpeg' : ''), show = isPhoto(type) || type.startsWith('video/')
      files = [...files, { id, name: file.name, size: file.size, type, status: 'waiting', file, url: show ? urlFor(file) : undefined }]
      refresh()
      const why = await check(file)
      if (!find(id)) continue
      if (why) { put(id, { status: 'refused', note: why }); said = `${file.name}: ${why}` }
      else { const ready = await smaller(file); if (!find(id)) continue; put(id, { file: ready, name: ready.name, size: ready.size, type: ready.type || type, status: opts.send && !opts.manual ? 'waiting' : 'ready' }) }
      queue()
    }
    refresh()
    tell()
  }
  /** Files from a drop, folders opened. */
  const unpack = async (data: DataTransfer): Promise<File[]> => {
    const roots = [...data.items].map((i) => (i.kind === 'file' ? i.webkitGetAsEntry?.() : null)).filter((x): x is FileSystemEntry => !!x)
    if (!roots.some((r) => r.isDirectory)) return [...data.files]
    const out: File[] = []
    const walk = async (e: FileSystemEntry): Promise<void> => {
      if (out.length > 500) return
      if (e.isFile) { out.push(await new Promise<File>((ok, no) => (e as FileSystemFileEntry).file(ok, no))); return }
      const r = (e as FileSystemDirectoryEntry).createReader()
      for (;;) { const some = await new Promise<FileSystemEntry[]>((ok, no) => r.readEntries(ok, no)); if (!some.length) return; for (const x of some) await walk(x) }
    }
    for (const r of roots) await walk(r)
    return out.filter((f) => !f.name.startsWith('.'))
  }

  const hasFiles = (e: DragEvent) => [...(e.dataTransfer?.types ?? [])].includes('Files')
  const onEnter = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); over++; refresh() }
  const onOver = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); e.dataTransfer!.dropEffect = 'copy' }
  const onLeave = (e: DragEvent) => { if (!hasFiles(e)) return; over = Math.max(0, over - 1); refresh() }
  const onDrop = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); over = 0; near = false; refresh(); void unpack(e.dataTransfer!).then(take) }
  // Files anywhere over the page make the box ready for them. One that is let go beside it isn't opened by the browser instead.
  let away: ReturnType<typeof setTimeout> | undefined
  const onNear = (e: DragEvent) => { if (!hasFiles(e)) return; if (!near) { near = true; refresh() } clearTimeout(away); away = setTimeout(() => { near = false; over = 0; refresh() }, 220) }
  const onPick = (e: Event) => { const f = e.target as HTMLInputElement; if (f.dataset.slot !== 'media-upload-input' || !f.files?.length) return; e.stopPropagation(); const list = [...f.files]; f.value = ''; void take(list) }
  const onPaste = (e: ClipboardEvent) => {
    const list = [...(e.clipboardData?.files ?? [])], on = document.activeElement
    if (!list.length || editing || on?.closest('input, textarea, [contenteditable="true"]') || !root?.checkVisibility()) return
    e.preventDefault()
    void take(list)
  }

  const grid = () => root?.querySelector<HTMLElement>('[data-slot="media-upload-files"]') ?? null
  const hang = () => {
    const g = grid()
    if (g && !wall) wall = masonry(g, { ...look(), tiles: '[data-slot="media-upload-item"]' })
    else if (!g && wall) { wall.destroy(); wall = undefined }
  }
  const look = () => (opts.layout === 'list' ? { columnWidth: 100000, gap: 8 } : { columnWidth: 148, gap: 10 })
  /** Puts a file in another's place. */
  const shift = (id: string, to: number) => { const from = files.findIndex((f) => f.id === id), i = Math.max(0, Math.min(files.length - 1, to)); if (from < 0 || from === i) return false; const list = [...files]; list.splice(i, 0, ...list.splice(from, 1)); files = list; refresh(); return true }
  const onDown = (e: PointerEvent) => {
    const tile = (e.target as Element).closest<HTMLElement>('[data-slot="media-upload-item"]'), card = tile?.firstElementChild as HTMLElement | null
    if (e.button || !tile || !card || files.length < 2 || (e.target as Element).closest('button')) return
    const id = tile.dataset.id!, r = tile.getBoundingClientRect(), grip = { x: e.clientX - r.left, y: e.clientY - r.top }, order = files.map((f) => f.id).join()
    let at = { x: e.clientX, y: e.clientY }, on = false, frame = 0
    // The tile's place glides about under it; the card itself is held to the pointer every frame.
    const keep = () => { const now = root?.querySelector<HTMLElement>(`[data-slot="media-upload-item"][data-id="${id}"]`), c = now?.firstElementChild as HTMLElement | null; if (now && c) { const q = now.getBoundingClientRect(); c.style.translate = `${(at.x - grip.x - q.left).toFixed(1)}px ${(at.y - grip.y - q.top).toFixed(1)}px` } frame = requestAnimationFrame(keep) }
    const moveTo = (m: PointerEvent) => {
      if (m.pointerId !== e.pointerId) return
      at = { x: m.clientX, y: m.clientY }
      if (!on) { if (Math.hypot(at.x - e.clientX, at.y - e.clientY) < 5) return; on = true; held = id; refresh(); keep() }
      const mid = { x: at.x - grip.x + r.width / 2, y: at.y - grip.y + r.height / 2 }, g = grid()!.getBoundingClientRect(), n = wall?.columns ?? 1, gap = look().gap, cw = (g.width - gap * (n - 1)) / n + gap
      const to = Math.max(0, Math.min(files.length - 1, Math.max(0, Math.floor((mid.y - g.top) / (r.height + gap))) * n + Math.max(0, Math.min(n - 1, Math.floor((mid.x - g.left) / cw)))))
      shift(id, to)
    }
    const drop = (u?: PointerEvent) => {
      if (u && u.pointerId !== e.pointerId) return
      stopHold?.()
      if (!on) return
      cancelAnimationFrame(frame)
      held = ''
      const c = root?.querySelector<HTMLElement>(`[data-slot="media-upload-item"][data-id="${id}"]`)?.firstElementChild as HTMLElement | null
      refresh()
      // The theme's own spring takes it home.
      if (c) requestAnimationFrame(() => { c.style.translate = '' })
      if (files.map((f) => f.id).join() !== order) tell()
    }
    stopHold = () => { window.removeEventListener('pointermove', moveTo); window.removeEventListener('pointerup', drop); window.removeEventListener('pointercancel', drop); stopHold = undefined }
    window.addEventListener('pointermove', moveTo)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)
  }
  const onKey = (e: KeyboardEvent) => {
    if (editing) {
      if (e.key === 'Escape') { e.preventDefault(); api.closeEditor(); return }
      if (e.key !== 'Tab') return
      const box = root?.querySelector('[data-slot="media-upload-editor"]'), all = [...(box?.querySelectorAll<HTMLElement>('button:not([disabled]), input, [tabindex]:not([tabindex="-1"])') ?? [])].filter((x) => x.checkVisibility() && x.tabIndex >= 0), on = document.activeElement as HTMLElement
      if (!all.length) return
      if (!all.includes(on) && !box?.contains(on)) { e.preventDefault(); all[0].focus() }
      else if (e.shiftKey && on === all[0]) { e.preventDefault(); all.at(-1)!.focus() }
      else if (!e.shiftKey && on === all.at(-1)) { e.preventDefault(); all[0].focus() }
      return
    }
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-slot="media-upload-card"]')
    if (!card || e.target !== card) return
    const id = card.parentElement!.dataset.id!, i = files.findIndex((f) => f.id === id), n = wall?.columns ?? 1
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); const next = files[i + 1]?.id ?? files[i - 1]?.id; api.remove(id); requestAnimationFrame(() => (next ? focusOn(next) : root?.querySelector<HTMLElement>('[data-slot="media-upload-browse"]')?.focus())); return }
    const by = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n } as Record<string, number>)[e.key]
    if (!by) return
    e.preventDefault()
    if (e.altKey) { if (shift(id, i + by)) { said = `${files.find((f) => f.id === id)!.name}, number ${files.findIndex((f) => f.id === id) + 1} of ${files.length}`; refresh(); tell(); requestAnimationFrame(() => focusOn(id)) } }
    else { const to = files[i + by]?.id; if (to) focusOn(to) }
  }
  const focusOn = (id: string) => root?.querySelector<HTMLElement>(`[data-slot="media-upload-item"][data-id="${id}"] [data-slot="media-upload-card"]`)?.focus()

  const api = {
    ...s,
    /** Opens the system's file dialog. Call it from a press. */
    browse() { root?.querySelector<HTMLInputElement>('[data-slot="media-upload-input"]')?.click() },
    /** Adds files, as if they had been dropped. */
    add(list: Iterable<File>) { return take([...list]) },
    /** Sends everything that is ready, when `manual` is on. */
    start() { files = files.map((f) => (f.status === 'ready' && f.file ? { ...f, status: 'waiting' } : f)); queue(); refresh() },
    remove(id: string) {
      const f = find(id)
      if (!f) return
      const stop = going.get(id)
      going.delete(id)
      stop?.abort()
      letGo(f.url)
      progress.delete(id)
      files = files.filter((x) => x.id !== id)
      refresh(); tell(); queue()
    },
    retry(id: string) { if (find(id)?.status !== 'failed') return; put(id, { status: 'waiting', note: undefined }); queue(); refresh() },
    edit(id: string) {
      if (!find(id)?.url) return
      lastFocus = document.activeElement as HTMLElement
      editing = id
      refresh()
      requestAnimationFrame(() => {
        const o = root?.querySelector<HTMLElement>('[data-slot="media-upload-editor"]')
        if (!o) return
        if (o.showPopover && !o.matches(':popover-open')) { o.popover = 'manual'; o.showPopover() }
        o.querySelector<HTMLElement>('[data-slot="photo-editor-stage"]')?.focus({ preventScroll: true })
      })
    },
    closeEditor() {
      if (!editing) return
      const id = editing
      editing = ''
      refresh()
      // The button that opened it is gone while an edited photo goes up again: its card will do.
      requestAnimationFrame(() => requestAnimationFrame(() => { if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true }); else focusOn(id) }))
    },
    /** Takes the photo editor's result in place of the file, and sends it again if it had gone. */
    edited(e: PhotoResult) {
      const f = find(editing)
      if (!f) return
      const type = e.blob.type, name = f.name.replace(/\.[^.]+$/, '') + (type === 'image/png' ? '.png' : type === 'image/webp' ? '.webp' : '.jpg'), file = new File([e.blob], name, { type })
      letGo(f.url)
      put(f.id, { file, name, type, size: file.size, url: urlFor(file), status: opts.send && !opts.manual ? 'waiting' : 'ready', note: undefined })
      said = `${name} edited`
      api.closeEditor()
      queue(); refresh(); tell()
    },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      hang()
      nodes = new MutationObserver(hang)
      nodes.observe(root, { childList: true, subtree: true })
      root.addEventListener('dragenter', onEnter)
      root.addEventListener('dragover', onOver)
      root.addEventListener('dragleave', onLeave)
      root.addEventListener('drop', onDrop)
      root.addEventListener('change', onPick)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
      window.addEventListener('dragover', onNear)
      document.addEventListener('paste', onPaste)
      fill()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange, onUploaded: next.onUploaded ?? opts.onUploaded } },
    setFiles(next?: MediaFile[]) { if (!next || next === files || next === opts.files) return; opts = { ...opts, files: next }; files = next; refresh(); fill() },
    setSend(send?: SendFile) { opts = { ...opts, send }; if (root) queue() },
    setAccept(accept?: string) { opts = { ...opts, accept }; refresh() },
    setMaxMb(maxMb?: number) { opts = { ...opts, maxMb }; refresh() },
    setMaxFiles(maxFiles?: number) { opts = { ...opts, maxFiles }; refresh() },
    setMinSide(minSide?: number) { opts = { ...opts, minSide } },
    setShrinkTo(shrinkTo?: number) { opts = { ...opts, shrinkTo } },
    setLayout(layout?: 'grid' | 'list') { opts = { ...opts, layout }; refresh(); wall?.update(look()) },
    setEditable(editable?: boolean) { opts = { ...opts, editable }; refresh() },
    setManual(manual?: boolean) { opts = { ...opts, manual }; refresh() },
    setName(name?: string) { opts = { ...opts, name }; fill() },
    setPrompt(prompt?: string) { opts = { ...opts, prompt }; refresh() },
    setHint(hint?: string) { opts = { ...opts, hint }; refresh() },
    destroy() {
      for (const c of going.values()) c.abort()
      going.clear()
      for (const u of urls) URL.revokeObjectURL(u)
      urls.clear()
      clearTimeout(away)
      stopHold?.()
      wall?.destroy(); wall = undefined
      nodes?.disconnect()
      root?.removeEventListener('dragenter', onEnter)
      root?.removeEventListener('dragover', onOver)
      root?.removeEventListener('dragleave', onLeave)
      root?.removeEventListener('drop', onDrop)
      root?.removeEventListener('change', onPick)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      window.removeEventListener('dragover', onNear)
      document.removeEventListener('paste', onPaste)
      root = undefined
    },
  }
  return api
}
