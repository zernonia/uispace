// Media upload: files from anywhere (dropped, chosen, pasted, a folder, an address, the camera, the
// microphone, the screen), shown at once, checked, made ready and sent a few at a time. They can be put
// in order, renamed, edited, cut, stopped, tried again and brought back.
import { bindDrag } from '@ui-sdk/core'
import { store } from '../store'
import { masonry } from './masonry'
import { clock, createCapture, type CaptureKind } from './media-capture'
import { canCut, cutFilm, isPhoto, mainColour, measureMedia, soundShape, type MediaFacts } from './media-film'
import type { SendFile } from './media-send'
import type { PhotoEdits, PhotoResult, PhotoWords } from './photo-editor'

export { postFile, putFile, tusFile, UploadError, type SendFile } from './media-send'
export { cutFilm, measureMedia, soundShape, type MediaFacts } from './media-film'
export type { CaptureKind, CaptureView } from './media-capture'

export type MediaStatus = 'ready' | 'waiting' | 'working' | 'uploading' | 'done' | 'failed' | 'refused'
export interface MediaFile {
  id: string
  name: string
  /** In bytes. */
  size: number
  type: string
  /** The file itself for one just added, or its address for one already on your server. */
  url?: string
  /** A small picture of it, when `url` isn't one. */
  poster?: string
  status: MediaStatus
  /** Why it was refused or failed. */
  note?: string
  file?: File
  /** Its place in a folder that was dropped or chosen: `holiday/day 1/`. */
  path?: string
  width?: number
  height?: number
  seconds?: number
  /** What your `send` gave back. */
  result?: unknown
  edits?: PhotoEdits
}
export type MediaSource = 'folder' | 'link' | CaptureKind
export interface MediaLimits {
  minMb?: number
  /** All files together. */
  totalMb?: number
  minFiles?: number
  minWidth?: number
  minHeight?: number
  maxWidth?: number
  maxHeight?: number
  minSeconds?: number
  maxSeconds?: number
  /** What a file's name has to match. */
  name?: RegExp
  /** Refuse a file that is already here. */
  noRepeats?: boolean
}
export interface MediaImages {
  /** The longest side, in pixels. */
  maxSize?: number
  /** Cut to a shape round the middle: width over height. */
  crop?: number
  type?: 'image/jpeg' | 'image/png' | 'image/webp'
  quality?: number
}
export interface MediaWords {
  prompt: string; choose: string; dropNow: string; each: string; photos: string; films: string; sounds: string
  folder: string; link: string; camera: string; voice: string; screen: string; linkHint: string; add: string
  remove: string; stop: string; retry: string; edit: string; cut: string; upload: string; rename: string; play: string; pause: string; mute: string; unmute: string; position: string
  uploadOne: string; uploadAll: string; pauseAll: string; resume: string; total: string; left: string; paused: string; offline: string
  removed: string; undo: string; uploaded: string; failed: string; edited: string; moved: string; percent: string; waiting: string; preparing: string; cutting: string; trying: string
  noKind: string; noThis: string; tooBig: string; tooSmall: string; tooMuch: string; tooMany: string; tooFew: string; smallPicture: string; largePicture: string; tooShort: string; tooLong: string; badName: string; repeat: string; badLink: string; still: string
  photo: string; film: string; shoot: string; record: string; done: string; cancel: string; flip: string; close: string; from: string; to: string; noCamera: string; noVoice: string; noScreen: string
}
const WORDS: MediaWords = {
  prompt: 'Drop photos or files here', choose: 'Choose', dropNow: 'Let go to add them', each: 'up to {size} each', photos: 'photos', films: 'films', sounds: 'sounds',
  folder: 'Folder', link: 'Link', camera: 'Camera', voice: 'Voice', screen: 'Screen', linkHint: 'Paste the address of a file', add: 'Add',
  remove: 'Remove {name}', stop: 'Stop {name}', retry: 'Try {name} again', edit: 'Edit {name}', cut: 'Cut {name}', upload: 'Upload {name}', rename: 'Rename {name}', play: 'Play {name}', pause: 'Pause {name}', mute: 'Mute {name}', unmute: 'Unmute {name}', position: 'Position in {name}',
  uploadOne: 'Upload one file', uploadAll: 'Upload {n} files', pauseAll: 'Pause', resume: 'Resume', total: '{done} of {all} up', left: 'about {time} left', paused: 'Paused', offline: 'Waiting for the connection',
  removed: 'Removed {name}', undo: 'Undo', uploaded: '{name} uploaded', failed: '{name} failed', edited: '{name} edited', moved: '{name}, number {n} of {all}', percent: '{p} of {size}', waiting: 'Waiting', preparing: 'Making it ready', cutting: 'Cutting, {p}', trying: '{why}. Trying again',
  noKind: '{kind} files don’t go here', noThis: 'This kind of file doesn’t go here', tooBig: 'Over {size}', tooSmall: 'Under {size}', tooMuch: 'Together over {size}', tooMany: 'Only {n} files fit', tooFew: 'Add at least {n} files', smallPicture: 'Too small: {width} × {height}', largePicture: 'Too large: {width} × {height}', tooShort: 'Shorter than {time}', tooLong: 'Longer than {time}', badName: 'This name can’t be used', repeat: 'Already here', badLink: 'Nothing could be fetched from there', still: 'Files are still going up',
  photo: 'Photo', film: 'Film', shoot: 'Take the photo', record: 'Record', done: 'Done', cancel: 'Cancel', flip: 'Other camera', close: 'Close', from: 'Start of the cut', to: 'End of the cut', noCamera: 'The camera can’t be used. Allow it in your browser’s settings.', noVoice: 'The microphone can’t be used. Allow it in your browser’s settings.', noScreen: 'The screen can’t be shared here.',
}
export type MediaCheck = (file: File, about: MediaFacts) => string | undefined | void | Promise<string | undefined | void>
export type MediaUnsend = (file: MediaFile) => unknown
export type MediaRename = (name: string, file: File) => string
export type MediaPoster = (file: File) => string | undefined | Promise<string | undefined>
export type MediaTransform = (file: File) => File | Blob | Promise<File | Blob>
type Options = {
  files?: MediaFile[]
  send?: SendFile
  unsend?: MediaUnsend
  accept?: string
  maxMb?: number
  maxFiles?: number
  limits?: MediaLimits
  check?: MediaCheck
  images?: MediaImages
  transform?: MediaTransform
  rename?: MediaRename
  poster?: MediaPoster
  sources?: MediaSource[]
  layout?: 'grid' | 'list' | 'cards'
  columns?: number
  mediaHeight?: 'auto' | number | number[]
  fit?: 'cover' | 'contain'
  parallax?: number
  editable?: boolean
  renameable?: boolean
  manual?: boolean
  atOnce?: number
  retries?: number
  keep?: string
  dropAnywhere?: boolean
  noDrop?: boolean
  disabled?: boolean
  name?: string
  formValue?: 'files' | 'results' | 'data'
  prompt?: string
  hint?: string
  words?: Partial<MediaWords>
  editorWords?: Partial<PhotoWords>
  locale?: string
  onChange?: (e: { files: MediaFile[]; valid: boolean }) => void
  onUploaded?: (e: { file: MediaFile; result: unknown }) => void
  onAllUploaded?: (e: { files: MediaFile[] }) => void
}
let made = 0

/** Bytes as people write them. */
export const fileSize = (b: number, locale?: string) => { const [v, u] = b >= 1e9 ? [b / 1e9, 'GB'] : b >= 1e6 ? [b / 1e6, 'MB'] : [Math.max(1, Math.round(b / 1e3)), 'KB']; return `${v.toLocaleString(locale ?? 'en', { maximumFractionDigits: 1 })} ${u}` }
/** Whether a file fits an `accept` list: `image/*`, `.pdf`, `video/mp4`. */
export function accepts(accept: string | undefined, file: { name: string; type: string }): boolean {
  const list = (accept ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean)
  return !list.length || list.some((a) => (a.startsWith('.') ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a))
}
const KINDS: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif', svg: 'image/svg+xml', mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg', pdf: 'application/pdf', txt: 'text/plain', md: 'text/markdown', csv: 'text/csv', json: 'application/json' }
const kindOf = (f: { name: string; type: string }) => f.type || (KINDS[f.name.split('.').pop()?.toLowerCase() ?? ''] ?? '')
const isFilm = (t: string) => t.startsWith('video/'), isSound = (t: string) => t.startsWith('audio/'), isText = (t: string) => t.startsWith('text/') || t === 'application/json'
const extOf = (type: string, was: string) => (type === 'image/png' ? '.png' : type === 'image/webp' ? '.webp' : type === 'image/jpeg' ? (/\.jpe?g$/i.exec(was)?.[0] ?? '.jpg') : type === 'video/mp4' ? '.mp4' : type === 'video/webm' ? '.webm' : (/\.\w+$/.exec(was)?.[0] ?? Object.entries(KINDS).find(([, t]) => t === type)?.[0].replace(/^/, '.') ?? ''))
const base = (n: string) => n.replace(/\.[^.]+$/, '')
const say = (text: string, v: Record<string, string | number> = {}) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''))
const dataUrl = (f: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = no; r.readAsDataURL(f) })
/** A small drawer in the browser's own database, for files that haven't gone up yet. */
const drawer = <T>(mode: IDBTransactionMode, job: (s: IDBObjectStore) => IDBRequest<T>) => new Promise<T>((ok, no) => {
  const o = indexedDB.open('uispace-media', 1)
  o.onupgradeneeded = () => o.result.createObjectStore('files')
  o.onerror = () => no(o.error)
  o.onsuccess = () => { const db = o.result, r = job(db.transaction('files', mode).objectStore('files')); r.onsuccess = () => { ok(r.result); db.close() }; r.onerror = () => { no(r.error); db.close() } }
})

type Extra = { p: number; tint?: string; ratio?: number; shape?: string; text?: string; tries?: number; repeat?: ReturnType<typeof setTimeout>; sent?: boolean }

export function createMediaUpload(options: Options) {
  let opts = options
  let files: MediaFile[] = options.files ?? []
  let root: HTMLElement | undefined
  let wall: ReturnType<typeof masonry> | undefined
  let nodes: MutationObserver | undefined
  let form: HTMLFormElement | null = null
  let over = 0
  let near = false
  let editing = ''
  let naming = ''
  let held = ''
  let said = ''
  let problem = ''
  // Whether the problem is one of the form's, and goes once it is put right.
  let asked = false
  let linking = false
  let fetching = false
  let paused = false
  let offline = false
  let playing = ''
  let cutting: { id: string; a: number; b: number; all: number } | null = null
  let gone: { file: MediaFile; at: number; timer: ReturnType<typeof setTimeout>; now: () => void } | null = null
  let batch: { ids: Set<string>; from: number; bytes: number; last: number; pace: number } | null = null
  let stopHold: (() => void) | undefined
  let lastFocus: HTMLElement | null = null
  let gliding = 0
  let playFrame = 0
  let keeping: ReturnType<typeof setTimeout> | undefined
  const loud = new Set<string>()
  const extras = new Map<string, Extra>()
  const going = new Map<string, AbortController>()
  const urls = new Set<string>()
  const paths = new WeakMap<File, string>()
  const w = (): MediaWords => ({ ...WORDS, ...opts.words })
  const size = (b: number) => fileSize(b, opts.locale)
  const pct = (p: number) => p.toLocaleString(opts.locale ?? 'en', { style: 'percent', maximumFractionDigits: 0 })
  const extra = (id: string) => { let e = extras.get(id); if (!e) extras.set(id, (e = { p: 0 })); return e }
  const many = () => opts.maxFiles !== 1
  const good = () => files.filter((f) => f.status !== 'refused')
  const full = () => many() && good().length >= (opts.maxFiles ?? Infinity)
  const few = () => good().length < (opts.limits?.minFiles ?? 0)
  const busyOne = (f: MediaFile) => ['waiting', 'uploading', 'working'].includes(f.status)
  const valid = () => !few() && !files.some((f) => busyOne(f) || f.status === 'failed' || f.status === 'refused')
  const capture = createCapture({ change: () => refresh(), file: (f) => void take([f]), find: (slot) => root?.querySelector<HTMLElement>(`[data-slot="${slot}"]`) ?? null, words: w })

  const kinds = () => {
    const list = (opts.accept ?? '').split(',').map((x) => x.trim()).filter(Boolean).map((x) => (x === 'image/*' ? w().photos : x === 'video/*' ? w().films : x === 'audio/*' ? w().sounds : x.startsWith('.') ? x.slice(1).toUpperCase() : x.replace(/^.*\//, '').toUpperCase()))
    const all = [...new Set(list), ...(opts.maxMb ? [say(w().each, { size: size(opts.maxMb * 1e6) })] : [])].join(', ')
    return all && all[0].toUpperCase() + all.slice(1)
  }
  const total = () => {
    if (!batch) return { on: false, p: '0', words: '' }
    const list = files.filter((f) => (batch!.ids.has(f.id) || (f.status === 'working' && !opts.manual)) && f.status !== 'refused'), bytes = list.reduce((n, f) => n + f.size, 0) || 1, sent = list.reduce((n, f) => n + f.size * (f.status === 'done' ? 1 : extra(f.id).p), 0), left = batch.pace > 0 ? (bytes - sent) / batch.pace : 0
    const time = left > 90 ? new Intl.NumberFormat(opts.locale ?? 'en', { style: 'unit', unit: 'minute', unitDisplay: 'short' }).format(Math.round(left / 60)) : new Intl.NumberFormat(opts.locale ?? 'en', { style: 'unit', unit: 'second', unitDisplay: 'short' }).format(Math.max(1, Math.round(left)))
    return { on: list.length > 1 || paused || offline, p: (sent / bytes).toFixed(3), words: [say(w().total, { done: list.filter((f) => f.status === 'done').length, all: list.length }), offline ? w().offline : paused ? w().paused : batch.pace > 0 ? say(w().left, { time }) : ''].filter(Boolean).join(', ') }
  }
  const view = () => {
    const ready = files.filter((f) => f.status === 'ready' && f.file), on = files.find((f) => f.id === editing), t = total(), words = w(), layout = opts.layout ?? 'grid', tall = opts.mediaHeight, can = (k: MediaSource) => !!opts.sources?.includes(k), cap = capture.view()
    return {
      words, accept: opts.accept ?? '', many: many(), over: over > 0, near, layout, some: files.length > 0, full: full(), said, problem, disabled: !!opts.disabled, noDrop: !!opts.noDrop, fit: opts.fit ?? 'cover',
      parallax: !!opts.parallax, parallaxHalf: `${(opts.parallax ?? 0) / 2}%`, parallaxBy: ((-(opts.parallax ?? 0) / 2 / (100 + (opts.parallax ?? 0))) * 100).toFixed(2),
      editing: !!on, editUrl: on?.url ?? '', edits: on?.edits, editName: on?.name ?? '', editLabel: say(words.edit, { name: on?.name ?? '' }), editSize: opts.images?.maxSize, editType: opts.images?.type, editorWords: opts.editorWords,
      prompt: over > 0 ? words.dropNow : (opts.prompt ?? words.prompt), hint: opts.hint ?? kinds(), field: opts.formValue && opts.formValue !== 'files' ? '' : (opts.name ?? ''), textField: opts.formValue && opts.formValue !== 'files' ? (opts.name ?? '') : '',
      start: opts.manual && opts.send && ready.length ? (ready.length === 1 ? words.uploadOne : say(words.uploadAll, { n: ready.length })) : '',
      sources: !!opts.sources?.length && !full(), folder: can('folder'), link: can('link'), camera: can('camera'), voice: can('voice'), screen: can('screen'), linking, fetching,
      totalOn: t.on, totalP: t.p, totalWords: t.words, paused, pauseLabel: paused ? words.resume : words.pauseAll,
      undo: gone ? say(words.removed, { name: gone.file.name }) : '',
      cam: cap.kind, camFilm: cap.film, camMode: cap.film ? 'film' : 'photo', camOn: cap.recording, camLive: cap.live, camTime: cap.time, camError: cap.error, camMany: cap.many && !cap.recording, camLabel: cap.kind === 'voice' ? words.voice : cap.kind === 'screen' ? words.screen : words.camera, camChoose: cap.kind === 'camera' && !cap.recording,
      files: files.map((f, i) => {
        const e = extra(f.id), photo = isPhoto(f.type) && !!f.url, film = isFilm(f.type) && !!f.url, sound = isSound(f.type) && !!f.url, busy = busyOne(f), v = { name: f.name }, trim = cutting?.id === f.id ? cutting : null
        const ratio = f.width && f.height ? f.width / f.height : e.ratio, h = Array.isArray(tall) ? tall[i % Math.max(1, tall.length)] : typeof tall === 'number' ? tall : 0, natural = tall === 'auto' || (layout === 'cards' && !h)
        const length = f.seconds ? clock(f.seconds) : '', note = f.note ?? (f.status === 'uploading' ? say(words.percent, { p: pct(e.p), size: size(f.size) }) : f.status === 'waiting' ? (offline ? words.offline : words.waiting) : f.status === 'working' ? words.preparing : [size(f.size), f.path && f.path.replace(/\/$/, '')].filter(Boolean).join(', '))
        const poster = f.poster ?? (photo ? f.url! : '')
        return {
          id: f.id, name: f.name, said: `${f.name}, ${note}`, note, busy, url: f.url ?? '', filmUrl: film && !f.url!.includes('#') ? `${f.url}#t=0.001` : (f.url ?? ''), poster, status: f.status, p: e.p.toFixed(3), tint: e.tint ?? 'transparent', tinted: !!e.tint, shape: e.shape ?? '', text: e.text ?? '',
          photo: !film && !sound && !!poster, film, sound: sound && !film, paper: !film && !sound && !poster && !e.text, page: !film && !sound && !poster && !!e.text, plays: (film || sound) && !busy && !trim, kind: (f.name.split('.').pop() ?? '').slice(0, 4).toUpperCase(),
          ratio: natural ? (film || photo || poster ? String(Math.min(2.4, Math.max(layout === 'cards' ? 0.8 : 0.6, ratio ?? 1.5))) : sound ? '4' : '2.4') : '', tall: h ? `${h}px` : 'auto', natural, fixed: !!h,
          held: f.id === held, movable: files.length > 1 && many() && !opts.disabled, naming: naming === f.id, canName: !!opts.renameable && !!f.file && !busy && f.status !== 'done' && !opts.disabled,
          canEdit: !!opts.editable && photo && f.type !== 'image/svg+xml' && !busy && f.status !== 'refused', canCut: !!opts.editable && film && !!f.seconds && !busy && !trim && f.status !== 'refused' && canCut(), canRetry: f.status === 'failed', canSend: !!opts.manual && !!opts.send && f.status === 'ready' && !!f.file, canRemove: !opts.disabled,
          playing: playing === f.id, loud: loud.has(f.id), length, playLabel: say(playing === f.id ? words.pause : words.play, v), muteLabel: say(loud.has(f.id) ? words.mute : words.unmute, v), seekLabel: say(words.position, v),
          retryLabel: say(words.retry, v), editLabel: say(words.edit, v), cutLabel: say(words.cut, v), sendLabel: say(words.upload, v), nameLabel: say(words.rename, v), removeLabel: say(busy ? words.stop : words.remove, v),
          trim: !!trim, a: trim ? (trim.a / trim.all).toFixed(4) : '0', b: trim ? (trim.b / trim.all).toFixed(4) : '1', aNow: trim ? Number(trim.a.toFixed(1)) : 0, bNow: trim ? Number(trim.b.toFixed(1)) : 0, all: trim ? Number(trim.all.toFixed(1)) : 0, trimTime: trim ? `${clock(trim.a)} – ${clock(trim.b)}` : '',
        }
      }),
    }
  }
  const s = store(view())
  const refresh = () => s.set(view())
  const find = (id: string) => files.find((f) => f.id === id)
  const put = (id: string, next: Partial<MediaFile>) => { files = files.map((f) => (f.id === id ? { ...f, ...next } : f)) }
  const urlFor = (b: Blob) => { const u = URL.createObjectURL(b); urls.add(u); return u }
  const letGo = (...list: (string | undefined)[]) => { for (const u of list) if (u && urls.delete(u)) URL.revokeObjectURL(u) }
  const tell = () => { if (asked && !few()) { problem = ''; asked = false } fill(); save(); refresh(); opts.onChange?.({ files, valid: valid() }) }
  /** Keeps a real field in step, so an ordinary form sends the files, or what the server gave back for them. */
  const fill = () => {
    const input = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-value"]'), text = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-text"]')
    if (input && typeof DataTransfer !== 'undefined') { const d = new DataTransfer(); for (const f of good()) if (f.file) d.items.add(f.file); input.files = d.files }
    if (!text) return
    if (opts.formValue === 'results') text.value = JSON.stringify(files.filter((f) => f.status === 'done').map((f) => f.result ?? f.url ?? f.id))
    else void Promise.all(good().map(async (f) => ({ name: f.name, type: f.type, data: f.file ? await dataUrl(f.file) : f.url }))).then((list) => { text.value = JSON.stringify(list) })
  }
  const save = () => {
    if (!opts.keep || typeof indexedDB === 'undefined') return
    clearTimeout(keeping)
    keeping = setTimeout(() => { const list = files.filter((f) => f.status !== 'refused').map((f) => ({ ...f, url: f.file ? undefined : f.url, poster: f.poster?.startsWith('blob:') ? undefined : f.poster, status: f.status === 'done' ? 'done' : 'ready', note: undefined })); void drawer('readwrite', (o) => (list.length ? o.put(list, opts.keep!) : o.delete(opts.keep!)) as IDBRequest).catch(() => {}) }, 200)
  }
  const restore = async () => {
    if (!opts.keep || typeof indexedDB === 'undefined') return
    const list = await drawer<MediaFile[] | undefined>('readonly', (o) => o.get(opts.keep!)).catch(() => undefined)
    if (!list?.length || !root) return
    const have = new Set(files.map((f) => f.id)), back = list.filter((f) => !have.has(f.id)).map((f) => ({ ...f, url: f.file && (isPhoto(f.type) || isFilm(f.type) || isSound(f.type)) ? urlFor(f.file) : f.url, status: f.status !== 'done' && opts.send && !opts.manual ? 'waiting' as const : f.status }))
    files = [...files, ...back]
    for (const f of back) void look(f.id)
    tell(); queue()
  }

  /** Finds what a file looks like: its size, its colour, its sound, its first lines. */
  const look = async (id: string) => {
    const f = find(id), e = extra(id)
    if (!f) return
    try {
      if (f.file && opts.poster && !f.poster) { const p = await opts.poster(f.file); if (p && find(id)) put(id, { poster: p }) }
      const pic = find(id)?.poster ?? (isPhoto(f.type) ? f.url : undefined)
      if (isSound(f.type) && f.size < 60e6 && !e.shape) { const b = f.file ?? (f.url ? await (await fetch(f.url)).blob() : undefined); if (b) e.shape = (await soundShape(b)).map((v, i) => `M${i * 4 + 2} ${(20 - v * 17).toFixed(1)}V${(20 + v * 17).toFixed(1)}`).join('') }
      else if (isText(f.type) && !e.text && f.size < 5e6) e.text = (await (f.file ?? (await (await fetch(f.url!)).blob())).slice(0, 900).text()).split('\n').slice(0, 14).join('\n')
      else if (pic && !e.tint) { const img = new Image(); if (!/^(blob|data):/.test(pic)) img.crossOrigin = 'anonymous'; img.src = pic; await img.decode(); e.tint = mainColour(img); e.ratio ??= img.naturalWidth / img.naturalHeight }
    } catch { /* it goes without */ }
    if (find(id)) refresh()
  }
  const problemWith = async (id: string, file: File, facts: MediaFacts): Promise<string> => {
    const l = opts.limits ?? {}, x = w(), mb = (n: number) => size(n * 1e6), len = (n: number) => clock(n)
    if (!accepts(opts.accept, { name: file.name, type: kindOf(file) })) return /\.\w{1,5}$/.test(file.name) ? say(x.noKind, { kind: file.name.split('.').pop()!.toUpperCase() }) : x.noThis
    if (opts.maxMb && file.size > opts.maxMb * 1e6) return say(x.tooBig, { size: mb(opts.maxMb) })
    if (l.minMb && file.size < l.minMb * 1e6) return say(x.tooSmall, { size: mb(l.minMb) })
    if (l.name && !new RegExp(l.name.source, l.name.flags.replace('g', '')).test(file.name)) return x.badName
    const others = good().filter((f) => f.id !== id)
    if (l.noRepeats && others.some((f) => f.name === file.name && (f.file ? f.file.lastModified === file.lastModified && f.file.size === file.size : f.size === file.size))) return x.repeat
    if (l.totalMb && others.reduce((n, f) => n + f.size, file.size) > l.totalMb * 1e6) return say(x.tooMuch, { size: mb(l.totalMb) })
    const { width, height, seconds } = facts
    if (width && height) {
      if (width < (l.minWidth ?? 0) || height < (l.minHeight ?? 0)) return say(x.smallPicture, { width, height })
      if (width > (l.maxWidth ?? Infinity) || height > (l.maxHeight ?? Infinity)) return say(x.largePicture, { width, height })
    }
    if (seconds !== undefined) { if (seconds < (l.minSeconds ?? 0)) return say(x.tooShort, { time: len(l.minSeconds!) }); if (seconds > (l.maxSeconds ?? Infinity) + 0.05) return say(x.tooLong, { time: len(l.maxSeconds!) }) }
    return (await opts.check?.(file, facts)) || ''
  }
  const prepare = async (file: File): Promise<File> => {
    const im = opts.images
    let out = file
    if (im && /^image\/(jpeg|png|webp|avif|bmp)$/.test(file.type)) {
      const bmp = await createImageBitmap(file).catch(() => null)
      if (bmp) {
        let [sw, sh] = [bmp.width, bmp.height]
        if (im.crop) { if (sw / sh > im.crop) sw = sh * im.crop; else sh = sw / im.crop }
        const k = Math.min(1, (im.maxSize ?? Infinity) / Math.max(sw, sh)), type = im.type ?? (file.type === 'image/png' ? 'image/png' : 'image/jpeg'), changed = k < 1 || !!im.crop || (!!im.type && im.type !== file.type)
        if (changed || file.size > 400_000) {
          const c = document.createElement('canvas'); c.width = Math.round(sw * k); c.height = Math.round(sh * k)
          const x = c.getContext('2d')!; x.imageSmoothingQuality = 'high'
          if (type === 'image/jpeg' && file.type !== 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height) }
          x.drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sh) / 2, sw, sh, 0, 0, c.width, c.height)
          const blob = await new Promise<Blob | null>((r) => c.toBlob(r, type, im.quality ?? 0.86))
          // One that is already as small as it gets is left alone.
          if (blob && (changed || blob.size < file.size)) out = new File([blob], base(file.name) + extOf(blob.type, file.name), { type: blob.type, lastModified: file.lastModified })
        }
        bmp.close()
      }
    }
    if (opts.transform) { const t = await opts.transform(out); out = t instanceof File ? t : new File([t], base(out.name) + extOf(t.type, out.name), { type: t.type || out.type, lastModified: out.lastModified }) }
    if (opts.rename) { const n = opts.rename(out.name, out); if (n && n !== out.name) out = new File([out], n, { type: out.type, lastModified: out.lastModified }) }
    return out
  }

  const moved = () => {
    if (!batch) return
    const now = performance.now(), sent = files.filter((f) => batch!.ids.has(f.id)).reduce((n, f) => n + f.size * (f.status === 'done' ? 1 : extra(f.id).p), 0), dt = now - batch.last
    if (dt < 300) return
    const pace = Math.max(0, sent - batch.bytes) / (dt / 1000)
    batch.pace = batch.pace ? batch.pace * 0.7 + pace * 0.3 : pace
    batch.bytes = sent; batch.last = now
  }
  const queue = () => {
    if (!opts.send || !root) { refresh(); return }
    const wait = files.filter((f) => f.status === 'waiting' && f.file)
    if (wait.length || going.size) { batch ??= { ids: new Set(), from: performance.now(), bytes: 0, last: performance.now(), pace: 0 }; for (const f of wait) batch.ids.add(f.id); for (const id of going.keys()) batch.ids.add(id) }
    else if (batch && !paused) { const all = files.filter((f) => batch!.ids.has(f.id)); batch = null; if (all.length && all.every((f) => f.status === 'done')) opts.onAllUploaded?.({ files: all }) }
    if (!paused && !offline) for (const f of wait) {
      if (going.size >= (opts.atOnce ?? 3)) break
      const e = extra(f.id)
      if (going.has(f.id) || e.repeat) continue
      const stop = new AbortController(), { id } = f, mine = () => going.get(id) === stop
      going.set(id, stop)
      e.p = 0
      put(id, { status: 'uploading', note: undefined })
      const over = () => { going.delete(id); tell(); queue() }
      let sending: Promise<unknown>
      try { sending = Promise.resolve(opts.send(f.file!, { id, signal: stop.signal, progress: (p) => { if (!mine()) return; e.p = Math.max(0, Math.min(1, p || 0)); moved(); refresh() } })) } catch (err) { sending = Promise.reject(err) }
      sending.then((result) => {
        if (!mine()) return
        Object.assign(e, { p: 1, tries: 0, sent: true })
        put(id, { status: 'done', note: undefined, result })
        said = say(w().uploaded, { name: f.name })
        const now = find(id)
        over()
        if (now) opts.onUploaded?.({ file: now, result })
      }, (err: unknown) => {
        if (!mine()) return
        const why = err instanceof Error && err.message ? err.message : say(w().failed, { name: f.name }), again = !(err && typeof err === 'object' && (err as { again?: boolean }).again === false)
        if (typeof navigator !== 'undefined' && !navigator.onLine) { offline = true; put(id, { status: 'waiting' }) }
        else if (again && (e.tries ?? 0) < (opts.retries ?? 2)) {
          // A little longer each time, and never all at the same moment.
          const pause = 900 * 2 ** (e.tries ?? 0) * (0.8 + Math.random() * 0.4)
          e.tries = (e.tries ?? 0) + 1
          put(id, { status: 'waiting', note: say(w().trying, { why }) })
          e.repeat = setTimeout(() => { e.repeat = undefined; if (find(id)?.status === 'waiting') { put(id, { note: undefined }); queue() } }, pause)
        } else { e.tries = 0; put(id, { status: 'failed', note: why }); said = say(w().failed, { name: f.name }) }
        over()
      })
    }
    refresh()
  }
  /** Stops one that is going up, without a word from its promise. */
  const halt = (id: string) => { const e = extras.get(id); clearTimeout(e?.repeat); if (e) e.repeat = undefined; const c = going.get(id); going.delete(id); c?.abort() }
  const swap = (id: string, file: File, more: Partial<MediaFile> = {}) => {
    const f = find(id)
    if (!f) return
    letGo(f.url, f.poster)
    const e = extra(id); e.tint = e.shape = e.text = undefined; e.ratio = undefined; e.p = 0
    if (e.sent) { e.sent = false; void opts.unsend?.(f) }
    put(id, { file, name: file.name, type: file.type, size: file.size, url: urlFor(file), poster: undefined, note: undefined, result: undefined, status: opts.send && !opts.manual ? 'waiting' : 'ready', ...more })
    void look(id)
  }
  const take = async (list: File[]) => {
    if (opts.disabled) return
    problem = ''
    for (const file of many() ? list : list.slice(0, 1)) {
      if (!many()) for (const f of [...files]) drop(f.id, false)
      if (full()) { problem = said = say(w().tooMany, { n: opts.maxFiles! }); break }
      const id = `media-${Date.now().toString(36)}-${++made}`, type = kindOf(file), show = isPhoto(type) || isFilm(type) || isSound(type)
      files = [...files, { id, name: file.name, size: file.size, type, status: 'working', file, path: paths.get(file) || undefined, url: show ? urlFor(file) : undefined }]
      refresh()
      const typed = file.type || !type ? file : new File([file], file.name, { type, lastModified: file.lastModified }), facts = await measureMedia(typed)
      if (!find(id)) continue
      put(id, facts)
      let why = ''
      try { why = await problemWith(id, typed, facts) } catch (e) { why = e instanceof Error ? e.message : w().noThis }
      if (!find(id)) continue
      if (why) { put(id, { status: 'refused', note: why }); said = `${file.name}: ${why}` }
      else {
        const ready = await prepare(typed).catch(() => typed)
        if (!find(id)) continue
        // What is shown is what is sent, so a crop can be seen.
        const now = find(id)!, changed = ready !== typed && ready.type.startsWith('image/'), url = changed ? urlFor(ready) : now.url
        if (changed) { letGo(now.url); Object.assign(facts, await measureMedia(ready)) }
        put(id, { file: ready, name: ready.name, size: ready.size, type: ready.type || type, url, ...facts, status: opts.send && !opts.manual ? 'waiting' : 'ready' })
      }
      void look(id)
      queue()
      tell()
    }
    refresh()
    tell()
  }
  const drop = (id: string, undo: boolean) => {
    const f = find(id), at = files.findIndex((x) => x.id === id)
    if (!f) return
    halt(id)
    gone?.now()
    files = files.filter((x) => x.id !== id)
    if (playing === id) playing = ''
    if (cutting?.id === id) cutting = null
    batch?.ids.delete(id)
    const now = () => { if (gone?.file.id === id) { clearTimeout(gone.timer); gone = null } if (f.status === 'done') void opts.unsend?.(f); letGo(f.url, f.poster); extras.delete(id); refresh() }
    if (undo) { said = say(w().removed, { name: f.name }); gone = { file: f, at, now, timer: setTimeout(() => gone?.file.id === id && gone.now(), 7000) } } else now()
  }
  const addLink = async (address: string) => {
    fetching = true; problem = ''
    refresh()
    try {
      const r = await fetch(address)
      if (!r.ok) throw new Error()
      const b = await r.blob(), end = address.startsWith('data:') ? '' : decodeURIComponent(new URL(address, location.href).pathname.split('/').pop() ?? ''), type = b.type.split(';')[0]
      // An address of a page isn't a file.
      if (type === 'text/html') throw new Error()
      const name = /\.\w{2,5}$/.test(end) ? end : `${end || 'file'}${Object.entries(KINDS).find(([, t]) => t === type)?.[0].replace(/^/, '.') ?? ''}`
      linking = false; fetching = false
      await take([new File([b], name, { type })])
    } catch { fetching = false; problem = said = w().badLink; refresh() }
  }
  /** Files from a drop, folders opened. */
  const unpack = async (data: DataTransfer): Promise<File[]> => {
    const roots = [...data.items].map((i) => (i.kind === 'file' ? i.webkitGetAsEntry?.() : null)).filter((x): x is FileSystemEntry => !!x)
    if (!roots.some((r) => r.isDirectory)) return [...data.files]
    const out: File[] = []
    const walk = async (e: FileSystemEntry): Promise<void> => {
      if (out.length > 1000) return
      if (e.isFile) { const f = await new Promise<File>((ok, no) => (e as FileSystemFileEntry).file(ok, no)); paths.set(f, e.fullPath.replace(/^\//, '').replace(/[^/]*$/, '')); out.push(f); return }
      const r = (e as FileSystemDirectoryEntry).createReader()
      for (;;) { const some = await new Promise<FileSystemEntry[]>((ok, no) => r.readEntries(ok, no)); if (!some.length) return; for (const x of some) await walk(x) }
    }
    for (const r of roots) await walk(r)
    return out.filter((f) => !f.name.startsWith('.'))
  }

  const hasFiles = (e: DragEvent) => { const t = [...(e.dataTransfer?.types ?? [])]; return !opts.noDrop && !opts.disabled && (t.includes('Files') || (!!opts.sources?.includes('link') && t.includes('text/uri-list'))) }
  const onEnter = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); over++; refresh() }
  const onOver = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); e.dataTransfer!.dropEffect = 'copy' }
  const onLeave = (e: DragEvent) => { if (!hasFiles(e)) return; over = Math.max(0, over - 1); refresh() }
  const onDrop = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); e.stopPropagation(); over = 0; near = false; refresh(); const d = e.dataTransfer!, link = d.getData('text/uri-list').split('\n').find((l) => l && !l.startsWith('#')); void unpack(d).then((l) => (l.length ? take(l) : link ? addLink(link) : undefined)) }
  // Files anywhere over the page make the box ready for them.
  let away: ReturnType<typeof setTimeout> | undefined
  const onNear = (e: DragEvent) => { if (!hasFiles(e)) return; if (opts.dropAnywhere) { e.preventDefault(); if (!over) { over = 1; refresh() } } if (!near) { near = true; refresh() } clearTimeout(away); away = setTimeout(() => { near = false; over = 0; refresh() }, 220) }
  const onAnywhere = (e: DragEvent) => { if (opts.dropAnywhere) onDrop(e) }
  const onChange = (e: Event) => {
    const f = e.target as HTMLInputElement
    if (f.dataset.slot !== 'media-upload-input' || !f.files?.length) return
    e.stopPropagation()
    const list = [...f.files].filter((x) => !x.name.startsWith('.'))
    for (const x of list) if (x.webkitRelativePath) paths.set(x, x.webkitRelativePath.replace(/[^/]*$/, ''))
    f.value = ''
    f.webkitdirectory = false
    void take(list)
  }
  const onPaste = (e: ClipboardEvent) => {
    const list = [...(e.clipboardData?.files ?? [])], on = document.activeElement
    if (!list.length || editing || opts.disabled || on?.closest('input, textarea, [contenteditable="true"]') || !root?.checkVisibility()) return
    e.preventDefault()
    void take(list)
  }
  const onSubmit = (e: Event) => { problem = few() ? say(w().tooFew, { n: opts.limits!.minFiles! }) : files.some(busyOne) && opts.send ? w().still : ''; asked = !!problem; if (problem) { e.preventDefault(); e.stopImmediatePropagation(); said = problem; root?.scrollIntoView({ block: 'nearest' }) } refresh() }
  const onReset = () => { for (const f of [...files]) drop(f.id, false); tell() }
  const onLine = () => { if (!offline) return; offline = false; queue() }
  const onUnload = (e: BeforeUnloadEvent) => { if (going.size) e.preventDefault() }

  // Playing. Only one sound or film at a time, and where it is goes straight to the page.
  const media = (id: string) => root?.querySelector<HTMLMediaElement>(`[data-slot="media-upload-item"][data-id="${id}"] :is(video, audio)`) ?? null
  const where = (id: string) => {
    const el = media(id), li = el?.closest<HTMLElement>('[data-slot="media-upload-item"]'), f = find(id)
    if (!el || !li) return
    const all = (Number.isFinite(el.duration) && el.duration) || f?.seconds || 0, t = Math.min(all, el.currentTime), bar = li.querySelector<HTMLInputElement>('[data-slot="media-upload-seek"]')
    li.style.setProperty('--t', all ? (t / all).toFixed(4) : '0')
    if (bar && !bar.matches(':active')) bar.value = String(all ? Math.round((t / all) * 1000) : 0)
    li.querySelector('[data-slot="media-upload-time"]')?.setAttribute('data-now', `${clock(t)} / ${clock(all)}`)
  }
  const tickPlay = () => { cancelAnimationFrame(playFrame); if (!playing) return; where(playing); const c = cutting, el = media(playing); if (c && c.id === playing && el && el.currentTime >= c.b) el.currentTime = c.a; playFrame = requestAnimationFrame(tickPlay) }
  const idOf = (e: Event) => (e.target as Element).closest?.<HTMLElement>('[data-slot="media-upload-item"]')?.dataset.id ?? ''
  const onMedia = (e: Event) => {
    const el = e.target as HTMLMediaElement, id = idOf(e)
    if (!id || !el.matches?.(':is(video, audio, img)')) return
    if (e.type === 'play') { if (playing && playing !== id) media(playing)?.pause(); playing = id; refresh(); tickPlay() }
    else if (e.type === 'pause' || e.type === 'ended') { if (playing === id) { playing = ''; refresh() } where(id) }
    else if (e.type === 'loadedmetadata') { const v = el as HTMLVideoElement, f = find(id); if (f && !f.seconds && Number.isFinite(el.duration)) put(id, { seconds: el.duration }); if (f && !f.width && v.videoWidth) put(id, { width: v.videoWidth, height: v.videoHeight }); refresh(); requestAnimationFrame(() => where(id)) }
    else if (e.type === 'loadeddata') { const x = extra(id); if (!x.tint && el instanceof HTMLVideoElement && el.videoWidth) { try { x.tint = mainColour(el); refresh() } catch { /* another site's film */ } } }
    else if (e.type === 'load') { const i = e.target as HTMLImageElement, x = extra(id), r = i.naturalWidth / i.naturalHeight; if (r && x.ratio !== r) { x.ratio = r; refresh() } }
    glide()
  }
  const onInput = (e: Event) => { const f = e.target as HTMLInputElement; if (f.dataset.slot !== 'media-upload-seek') return; const id = idOf(e), el = media(id), all = el && Number.isFinite(el.duration) ? el.duration : (find(id)?.seconds ?? 0); if (el) { el.currentTime = (Number(f.value) / 1000) * all; f.closest<HTMLElement>('[data-slot="media-upload-item"]')!.style.setProperty('--t', String(Number(f.value) / 1000)) } }
  /** Pictures larger than their window, sliding a little as the page scrolls. */
  const glide = () => { if (!opts.parallax || !root) return; gliding ||= requestAnimationFrame(() => { gliding = 0; for (const li of root?.querySelectorAll<HTMLElement>('[data-slot="media-upload-item"]') ?? []) { const r = li.getBoundingClientRect(), v = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2); if (Math.abs(v) < 1.6) li.style.setProperty('--shift', Math.max(-1, Math.min(1, v)).toFixed(3)) } }) }

  const cutMove = (which: 'a' | 'b', t: number) => {
    if (!cutting) return
    const least = Math.min(0.5, cutting.all / 2)
    if (which === 'a') cutting.a = Math.max(0, Math.min(cutting.b - least, t)); else cutting.b = Math.min(cutting.all, Math.max(cutting.a + least, t))
    const el = media(cutting.id)
    if (el) { el.pause(); el.currentTime = cutting[which] }
    refresh()
  }

  const grid = () => root?.querySelector<HTMLElement>('[data-slot="media-upload-files"]') ?? null
  const look_ = () => { const n = opts.columns; return opts.layout === 'list' ? { columnWidth: n ? 60 : 100000, maxColumns: n ?? 1, gap: 8 } : opts.layout === 'cards' ? { columnWidth: n ? 60 : 260, maxColumns: n ?? 2, gap: 12 } : { columnWidth: n ? 60 : 148, maxColumns: n, gap: 10 } }
  const hang = () => {
    const g = grid()
    if (g && !wall) { wall = masonry(g, { ...look_(), tiles: '[data-slot="media-upload-item"]' }); glide() }
    else if (!g && wall) { wall.destroy(); wall = undefined }
    // Given its address once: setting the same one again, as some frameworks do on every render, starts it over.
    for (const v of root?.querySelectorAll<HTMLVideoElement>('[data-slot="media-upload-item"] :is(video, audio)') ?? []) if (v.dataset.src && v.getAttribute('src') !== v.dataset.src) { if (v.matches('video')) { v.playsInline = true; v.muted = true } v.src = v.dataset.src }
    if (capture.view().kind) capture.attach()
  }
  /** Puts a file in another's place. */
  const shift = (id: string, to: number) => { const from = files.findIndex((f) => f.id === id), i = Math.max(0, Math.min(files.length - 1, to)); if (from < 0 || from === i) return false; const list = [...files]; list.splice(i, 0, ...list.splice(from, 1)); files = list; refresh(); return true }
  const onDown = (e: PointerEvent) => {
    const on = e.target as Element, handle = on.closest<HTMLElement>('[data-cut]')
    if (handle && cutting && !e.button) {
      e.preventDefault()
      handle.focus({ preventScroll: true })
      const bar = handle.parentElement!.getBoundingClientRect(), which = handle.dataset.cut as 'a' | 'b', off = e.clientX - bar.left - (cutting[which] / cutting.all) * bar.width
      stopHold = bindDrag(root!, e, { onMove: (m) => { const p = Math.max(0, Math.min(1, (m.x - off - bar.left) / bar.width)); cutMove(which, p * (cutting?.all ?? 0)) }, onEnd: () => { stopHold = undefined } })
      return
    }
    const tile = on.closest<HTMLElement>('[data-slot="media-upload-item"]'), card = tile?.firstElementChild as HTMLElement | null
    if (e.button || !tile || !card || files.length < 2 || !many() || opts.disabled || on.closest('button, input, [data-slot="media-upload-cut"]')) return
    const id = tile.dataset.id!, r = tile.getBoundingClientRect(), grip = { x: e.clientX - r.left, y: e.clientY - r.top }, order = files.map((f) => f.id).join()
    let at = { x: e.clientX, y: e.clientY }, on_ = false, frame = 0, last = 0
    const place = () => {
      // Tiles are of any height, so the one under the pointer is asked for, by where it will rest, not where it glides.
      const g = grid(), box = g?.getBoundingClientRect()
      if (!g || !box) return
      const x = at.x - box.left, y = at.y - box.top, all = [...g.querySelectorAll<HTMLElement>('[data-slot="media-upload-item"]')], under = all.findIndex((t) => x >= t.offsetLeft && x <= t.offsetLeft + t.offsetWidth && y >= t.offsetTop && y <= t.offsetTop + t.offsetHeight), below = y > g.offsetHeight
      if (performance.now() - last < 140) return
      if ((below ? shift(id, files.length - 1) : under >= 0 && all[under].dataset.id !== id && shift(id, files.findIndex((f) => f.id === all[under].dataset.id)))) last = performance.now()
    }
    // The tile's place glides about under it; the card itself is held to the pointer every frame. Near an edge, the page comes along.
    const keep = () => {
      const now = root?.querySelector<HTMLElement>(`[data-slot="media-upload-item"][data-id="${id}"]`), c = now?.firstElementChild as HTMLElement | null, edge = at.y < 60 ? at.y - 60 : at.y > innerHeight - 60 ? at.y - innerHeight + 60 : 0
      if (edge) scrollBy(0, edge / 5)
      place()
      if (now && c) { const q = now.getBoundingClientRect(); c.style.translate = `${(at.x - grip.x - q.left).toFixed(1)}px ${(at.y - grip.y - q.top).toFixed(1)}px` }
      frame = requestAnimationFrame(keep)
    }
    const moveTo = (m: PointerEvent) => {
      if (m.pointerId !== e.pointerId) return
      at = { x: m.clientX, y: m.clientY }
      if (!on_) { if (Math.hypot(at.x - e.clientX, at.y - e.clientY) < 5) return; on_ = true; held = id; refresh(); keep() }
    }
    const letDown = (u?: PointerEvent) => {
      if (u && u.pointerId !== e.pointerId) return
      stopHold?.()
      if (!on_) return
      cancelAnimationFrame(frame)
      last = 0
      if (u?.type === 'pointerup') place()
      held = ''
      const c = root?.querySelector<HTMLElement>(`[data-slot="media-upload-item"][data-id="${id}"]`)?.firstElementChild as HTMLElement | null
      refresh()
      // The theme's own spring takes it home.
      if (c) requestAnimationFrame(() => { c.style.translate = '' })
      if (files.map((f) => f.id).join() !== order) tell()
    }
    stopHold = () => { window.removeEventListener('pointermove', moveTo); window.removeEventListener('pointerup', letDown); window.removeEventListener('pointercancel', letDown); stopHold = undefined }
    window.addEventListener('pointermove', moveTo)
    window.addEventListener('pointerup', letDown)
    window.addEventListener('pointercancel', letDown)
  }
  const trap = (e: KeyboardEvent, box: Element | null | undefined) => {
    const all = [...(box?.querySelectorAll<HTMLElement>('button:not([disabled]), input, [tabindex]:not([tabindex="-1"])') ?? [])].filter((x) => x.checkVisibility() && x.tabIndex >= 0), on = document.activeElement as HTMLElement
    if (!all.length) return
    if (!box?.contains(on)) { e.preventDefault(); all[0].focus() }
    else if (e.shiftKey && on === all[0]) { e.preventDefault(); all.at(-1)!.focus() }
    else if (!e.shiftKey && on === all.at(-1)) { e.preventDefault(); all[0].focus() }
  }
  const onKey = (e: KeyboardEvent) => {
    const on = e.target as HTMLElement
    if (editing || capture.view().kind) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (editing) api.closeEditor(); else api.closeCapture() }
      else if (e.key === 'Tab') trap(e, root?.querySelector(`[data-slot="media-upload-${editing ? 'editor' : 'capture'}"]`))
      return
    }
    if (on.dataset.slot === 'media-upload-naming') { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const id = naming; if (e.key === 'Escape') naming = ''; else name(); refresh(); requestAnimationFrame(() => focusOn(id)) } return }
    if (on.dataset.slot === 'media-upload-address') { if (e.key === 'Enter') { e.preventDefault(); api.fetchLink() } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); linking = false; refresh() } return }
    if (on.dataset.cut && cutting) {
      const d = ({ ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 } as Record<string, number>)[e.key]
      if (d) { e.preventDefault(); cutMove(on.dataset.cut as 'a', cutting[on.dataset.cut as 'a'] + d * (e.shiftKey ? 1 : 0.1)) }
      return
    }
    const card = on.closest<HTMLElement>('[data-slot="media-upload-card"]')
    if (!card || on !== card) return
    const id = card.parentElement!.dataset.id!, i = files.findIndex((f) => f.id === id), n = wall?.columns ?? 1, side = getComputedStyle(card).direction === 'rtl' ? -1 : 1
    if (e.key === 'Delete' || e.key === 'Backspace') { if (opts.disabled) return; e.preventDefault(); const next = files[i + 1]?.id ?? files[i - 1]?.id; api.remove(id); requestAnimationFrame(() => (next ? focusOn(next) : root?.querySelector<HTMLElement>('[data-slot="media-upload-browse"]')?.focus())); return }
    if (e.key === ' ' && media(id)) { e.preventDefault(); api.play(id); return }
    if (e.key === 'F2') { e.preventDefault(); api.rename(id); return }
    const by = ({ ArrowLeft: -side, ArrowRight: side, ArrowUp: -n, ArrowDown: n } as Record<string, number>)[e.key]
    if (!by) return
    e.preventDefault()
    if (e.altKey && !opts.disabled) { if (shift(id, i + by)) { said = say(w().moved, { name: files.find((f) => f.id === id)!.name, n: files.findIndex((f) => f.id === id) + 1, all: files.length }); tell(); requestAnimationFrame(() => focusOn(id)) } }
    else { const to = files[i + by]?.id; if (to) focusOn(to) }
  }
  const name = () => {
    const f = find(naming), input = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-naming"]')
    naming = ''
    const next = input?.value.trim().replace(/[\\/:*?"<>|]/g, '')
    if (!f?.file || !next || next === base(f.name)) return
    const full = next + (/\.[^.]+$/.exec(f.name)?.[0] ?? '')
    put(f.id, { name: full, file: new File([f.file], full, { type: f.file.type, lastModified: f.file.lastModified }) })
    tell()
  }
  const onOut = (e: FocusEvent) => { if ((e.target as HTMLElement).dataset.slot === 'media-upload-naming' && naming) { name(); refresh() } }
  const focusOn = (id: string) => root?.querySelector<HTMLElement>(`[data-slot="media-upload-item"][data-id="${id}"] [data-slot="media-upload-card"]`)?.focus()
  /** Raises a panel to the browser's top layer, where nothing can cut it off. */
  const raise = (slot: string, focus: string) => requestAnimationFrame(() => {
    const o = root?.querySelector<HTMLElement>(`[data-slot="${slot}"]`)
    if (!o) return
    if (o.showPopover && !o.matches(':popover-open')) { o.popover = 'manual'; o.showPopover() }
    o.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true })
  })
  const comeBack = (id = '') => requestAnimationFrame(() => requestAnimationFrame(() => { if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true }); else if (id) focusOn(id) }))

  const api = {
    ...s,
    /** Opens the system's file dialog. Call it from a press. */
    browse() { root?.querySelector<HTMLInputElement>('[data-slot="media-upload-input"]')?.click() },
    /** The same, for a whole folder. */
    browseFolder() { const i = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-input"]'); if (!i) return; i.webkitdirectory = true; i.click(); i.addEventListener('cancel', () => { i.webkitdirectory = false }, { once: true }) },
    /** Adds files, as if they had been dropped. Also takes blobs, canvases and addresses, data URLs included. */
    async add(list: Iterable<File | Blob | HTMLCanvasElement | string> | File | Blob | HTMLCanvasElement | string) {
      for (const x of typeof list === 'string' || list instanceof Blob || (typeof HTMLCanvasElement !== 'undefined' && list instanceof HTMLCanvasElement) ? [list] : (list as Iterable<File>)) {
        if (typeof x === 'string') await addLink(x)
        else if (x instanceof File) await take([x])
        else { const b = x instanceof Blob ? x : await new Promise<Blob | null>((r) => (x as HTMLCanvasElement).toBlob(r)); if (b) await take([new File([b], `file${extOf(b.type, '') || ''}`, { type: b.type })]) }
      }
    },
    /** Opens or closes the field for an address. */
    askLink() { linking = !linking; problem = ''; refresh(); if (linking) requestAnimationFrame(() => root?.querySelector<HTMLElement>('[data-slot="media-upload-address"]')?.focus()) },
    fetchLink() { const v = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-address"]')?.value.trim(); if (v && !fetching) void addLink(v) },
    /** Opens the camera, the microphone or a recording of the screen. */
    capture(kind: CaptureKind) { lastFocus = document.activeElement as HTMLElement; capture.open(kind); raise('media-upload-capture', 'button') },
    captureMode(mode: string) { capture.mode(mode === 'film') },
    /** Takes the photo, or starts and stops the recording. */
    shutter() { const c = capture.view(); if (c.recording) { capture.stop(); comeBack() } else if (c.film) capture.record(); else { capture.shoot(); capture.close(); comeBack() } },
    flipCamera() { capture.flip() },
    closeCapture() { capture.close(); comeBack() },
    /** Sends everything that is ready, when `manual` is on. */
    start() { files = files.map((f) => (f.status === 'ready' && f.file ? { ...f, status: 'waiting' } : f)); queue() },
    /** Sends one of them. */
    sendOne(id: string) { if (find(id)?.status === 'ready') { put(id, { status: 'waiting' }); queue() } },
    /** Stops everything that is going up, or lets it go on. */
    pause() { paused = !paused; if (paused) for (const id of [...going.keys()].filter((k) => find(k)?.status === 'uploading')) { halt(id); put(id, { status: 'waiting' }) } queue() },
    remove(id: string) { if (!find(id)) return; problem = ''; drop(id, many()); tell(); queue() },
    /** Brings back the file that was just taken out. */
    undo() {
      if (!gone) return
      const { file, at, timer } = gone
      clearTimeout(timer)
      gone = null
      files = [...files.slice(0, at), { ...file, status: busyOne(file) ? 'waiting' : file.status }, ...files.slice(at)]
      tell(); queue()
      requestAnimationFrame(() => focusOn(file.id))
    },
    clear() { for (const f of [...files]) drop(f.id, false); tell(); queue() },
    retry(id: string) { if (find(id)?.status !== 'failed') return; extra(id).tries = 0; put(id, { status: 'waiting', note: undefined }); queue() },
    /** Lets people type a new name. */
    rename(id: string) { if (!opts.renameable || !find(id)?.file || find(id)!.status === 'done') return; naming = id; refresh(); requestAnimationFrame(() => { const i = root?.querySelector<HTMLInputElement>('[data-slot="media-upload-naming"]'); if (i) { i.value = base(find(id)?.name ?? ''); i.focus(); i.select() } }) },
    play(id: string) { const el = media(id); if (!el) return; if (el.paused) { if (el.ended) el.currentTime = 0; void el.play().catch(() => {}) } else el.pause() },
    mute(id: string) { const el = media(id); if (!el) return; el.muted = !el.muted; if (el.muted) loud.delete(id); else loud.add(id); refresh() },
    /** Opens the handles that cut a film. */
    cut(id: string) { const f = find(id); if (!f?.seconds) return; cutting = { id, a: 0, b: f.seconds, all: f.seconds }; refresh(); requestAnimationFrame(() => root?.querySelector<HTMLElement>('[data-cut="a"]')?.focus()) },
    cancelCut() { const id = cutting?.id; cutting = null; refresh(); if (id) requestAnimationFrame(() => focusOn(id)) },
    async applyCut() {
      const c = cutting, f = c && find(c.id)
      if (!c || !f?.url) return
      cutting = null
      media(c.id)?.pause()
      if (c.a < 0.05 && c.b > c.all - 0.05) { refresh(); return }
      const stop = new AbortController(), e = extra(c.id)
      halt(c.id)
      going.set(c.id, stop)
      e.p = 0
      put(c.id, { status: 'working', note: say(w().cutting, { p: pct(0) }) })
      refresh()
      requestAnimationFrame(() => focusOn(c.id))
      try {
        const out = await cutFilm(f.file ?? (await (await fetch(f.url)).blob()), c.a, c.b, { signal: stop.signal, progress: (p) => { if (going.get(c.id) !== stop) return; e.p = p; put(c.id, { note: say(w().cutting, { p: pct(p) }) }); refresh() } })
        if (going.get(c.id) !== stop) return
        going.delete(c.id)
        const file = new File([out], base(f.name) + extOf(out.type, f.name), { type: out.type, lastModified: Date.now() })
        swap(c.id, file, { width: f.width, height: f.height, seconds: c.b - c.a })
      } catch (err) { if (going.get(c.id) !== stop) return; going.delete(c.id); put(c.id, { status: f.status, note: undefined }); problem = err instanceof Error ? err.message : '' }
      tell(); queue()
    },
    edit(id: string) {
      if (!find(id)?.url) return
      lastFocus = document.activeElement as HTMLElement
      editing = id
      refresh()
      raise('media-upload-editor', '[data-slot="photo-editor-stage"]')
    },
    closeEditor() {
      if (!editing) return
      const id = editing
      editing = ''
      refresh()
      // The button that opened it is gone while an edited photo goes up again: its card will do.
      comeBack(id)
    },
    /** Takes the photo editor's result in place of the file, and sends it again if it had gone. */
    edited(e: PhotoResult) {
      const f = find(editing)
      if (!f) return
      const type = e.blob.type, file = new File([e.blob], base(f.name) + extOf(type, f.name), { type })
      halt(f.id)
      swap(f.id, file, { width: e.width, height: e.height })
      said = say(w().edited, { name: file.name })
      api.closeEditor()
      tell(); queue()
    },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      hang()
      nodes = new MutationObserver(hang)
      nodes.observe(root, { childList: true, subtree: true, attributeFilter: ['data-src'] })
      root.addEventListener('dragenter', onEnter)
      root.addEventListener('dragover', onOver)
      root.addEventListener('dragleave', onLeave)
      root.addEventListener('drop', onDrop)
      root.addEventListener('change', onChange)
      root.addEventListener('input', onInput)
      root.addEventListener('focusout', onOut)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
      for (const t of ['play', 'pause', 'ended', 'loadedmetadata', 'loadeddata', 'load']) root.addEventListener(t, onMedia, true)
      window.addEventListener('dragover', onNear)
      window.addEventListener('drop', onAnywhere)
      window.addEventListener('online', onLine)
      window.addEventListener('beforeunload', onUnload)
      window.addEventListener('scroll', glide, { capture: true, passive: true })
      document.addEventListener('paste', onPaste)
      form = root.closest('form')
      form?.addEventListener('submit', onSubmit, true)
      form?.addEventListener('reset', onReset)
      for (const f of files) void look(f.id)
      for (const el of root.querySelectorAll<HTMLMediaElement>('video, audio')) if (el.readyState > 0) for (const t of ['loadedmetadata', ...(el.readyState > 1 ? ['loadeddata'] : [])]) el.dispatchEvent(new Event(t))
      glide()
      fill()
      void restore()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange, onUploaded: next.onUploaded ?? opts.onUploaded, onAllUploaded: next.onAllUploaded ?? opts.onAllUploaded } },
    setFiles(next?: MediaFile[]) { if (!next || next === files || next === opts.files) return; opts = { ...opts, files: next }; files = next; refresh(); if (root) { fill(); for (const f of files) void look(f.id) } },
    setSend(send?: SendFile) { opts = { ...opts, send }; if (root) queue() },
    setUnsend(unsend?: Options['unsend']) { opts = { ...opts, unsend } },
    setAccept(accept?: string) { opts = { ...opts, accept }; refresh() },
    setMaxMb(maxMb?: number) { opts = { ...opts, maxMb }; refresh() },
    setMaxFiles(maxFiles?: number) { opts = { ...opts, maxFiles }; refresh() },
    setLimits(limits?: MediaLimits) { opts = { ...opts, limits } },
    setCheck(check?: MediaCheck) { opts = { ...opts, check } },
    setImages(images?: MediaImages) { opts = { ...opts, images }; refresh() },
    setTransform(transform?: MediaTransform) { opts = { ...opts, transform } },
    setRename(rename?: Options['rename']) { opts = { ...opts, rename } },
    setPoster(poster?: Options['poster']) { opts = { ...opts, poster } },
    setSources(sources?: MediaSource[]) { opts = { ...opts, sources }; refresh() },
    setLayout(layout?: Options['layout']) { if (layout === opts.layout) return; opts = { ...opts, layout }; refresh(); wall?.update(look_()); glide() },
    setColumns(columns?: number) { if (columns === opts.columns) return; opts = { ...opts, columns }; wall?.update(look_()) },
    setMediaHeight(mediaHeight?: Options['mediaHeight']) { opts = { ...opts, mediaHeight }; refresh() },
    setFit(fit?: Options['fit']) { opts = { ...opts, fit }; refresh() },
    setParallax(parallax?: number) { opts = { ...opts, parallax }; refresh(); glide() },
    setEditable(editable?: boolean) { opts = { ...opts, editable }; refresh() },
    setRenameable(renameable?: boolean) { opts = { ...opts, renameable }; refresh() },
    setManual(manual?: boolean) { opts = { ...opts, manual }; refresh() },
    setAtOnce(atOnce?: number) { opts = { ...opts, atOnce } },
    setRetries(retries?: number) { opts = { ...opts, retries } },
    setKeep(keep?: string) { if (keep === opts.keep) return; opts = { ...opts, keep }; if (root) void restore() },
    setDropAnywhere(dropAnywhere?: boolean) { opts = { ...opts, dropAnywhere } },
    setNoDrop(noDrop?: boolean) { opts = { ...opts, noDrop }; refresh() },
    setDisabled(disabled?: boolean) { opts = { ...opts, disabled }; refresh() },
    setName(name?: string) { opts = { ...opts, name }; refresh(); fill() },
    setFormValue(formValue?: Options['formValue']) { opts = { ...opts, formValue }; refresh(); fill() },
    setPrompt(prompt?: string) { opts = { ...opts, prompt }; refresh() },
    setHint(hint?: string) { opts = { ...opts, hint }; refresh() },
    setWords(words?: Partial<MediaWords>) { opts = { ...opts, words }; refresh() },
    setEditorWords(editorWords?: Partial<PhotoWords>) { opts = { ...opts, editorWords }; refresh() },
    setLocale(locale?: string) { opts = { ...opts, locale }; refresh() },
    destroy() {
      for (const id of [...going.keys()]) halt(id)
      for (const e of extras.values()) clearTimeout(e.repeat)
      if (gone) clearTimeout(gone.timer)
      clearTimeout(keeping)
      for (const u of urls) URL.revokeObjectURL(u)
      urls.clear()
      cancelAnimationFrame(gliding); gliding = 0
      cancelAnimationFrame(playFrame)
      clearTimeout(away)
      capture.close()
      stopHold?.()
      wall?.destroy(); wall = undefined
      nodes?.disconnect()
      root?.removeEventListener('dragenter', onEnter)
      root?.removeEventListener('dragover', onOver)
      root?.removeEventListener('dragleave', onLeave)
      root?.removeEventListener('drop', onDrop)
      root?.removeEventListener('change', onChange)
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('focusout', onOut)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      for (const t of ['play', 'pause', 'ended', 'loadedmetadata', 'loadeddata', 'load']) root?.removeEventListener(t, onMedia, true)
      window.removeEventListener('dragover', onNear)
      window.removeEventListener('drop', onAnywhere)
      window.removeEventListener('online', onLine)
      window.removeEventListener('beforeunload', onUnload)
      window.removeEventListener('scroll', glide, { capture: true })
      document.removeEventListener('paste', onPaste)
      form?.removeEventListener('submit', onSubmit, true)
      form?.removeEventListener('reset', onReset)
      root = undefined
    },
  }
  return api
}
