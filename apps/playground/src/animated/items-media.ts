// Demo data for the photo editor, media upload and flip counter.
import type { MediaFile, MediaImages, MediaLimits, MediaSource, MediaWords, SendFile } from '@uispace/core/media-upload'
import type { PhotoEdits, PhotoResult } from '@uispace/core/photo-editor'
import { P, Q, photo } from './photos'

export const editorPhoto: string = /* @__PURE__ */ photo(P.stokksnes, 1800, 1200)
export const lakePhoto: string = /* @__PURE__ */ photo(Q.studioDesk, 1600, 1067)
/** Edits as they would come back from your database. */
export const lakeEdits: PhotoEdits = {
  turn: 0, flip: false, tilt: 0, crop: { x: 0.06, y: 0.05, w: 0.9, h: 0.6 }, filter: 'gold', adjust: { vignette: 40 },
  marks: [
    { id: 'm1', kind: 'arrow', color: '#e5484d', size: 0.009, x: 0, y: 0, w: 0, h: 0, angle: 0, points: [[0.36, 0.17], [0.47, 0.31]] },
    { id: 'm2', kind: 'text', color: '#e5484d', size: 0.036, x: 0.28, y: 0.14, w: 0.304, h: 0.059, angle: -3, text: 'Move this left' },
  ],
}
export const savedPhoto = (e: PhotoResult): string => `${e.width} × ${e.height}, ${Math.round(e.blob.size / 1000)} KB`

const up = (id: string, name: string, size: number, pic: string, width = 1200, height = 800): MediaFile => ({ id, name, size, type: 'image/jpeg', status: 'done', url: photo(pic, width, height), width, height })
export const boatSources: MediaSource[] = ['folder', 'camera', 'voice', 'screen', 'link']
export const boatImages: MediaImages = { maxSize: 2400 }
/** Files that are already on the server: a photo, a film, a sound and some notes. */
export const boatFiles: MediaFile[] = [
  up('m-1', 'from-the-quay.jpg', 2_410_000, P.barrel),
  { id: 'm-2', name: 'north-shore.mp4', size: 764_000, type: 'video/mp4', status: 'done', url: '/demo/surf.mp4', width: 1280, height: 720, seconds: 8 },
  { id: 'm-3', name: 'bells-at-six.mp3', size: 84_500, type: 'audio/mpeg', status: 'done', url: '/demo/bells.mp3', seconds: 14 },
  { id: 'm-4', name: 'handover.txt', size: 1_200, type: 'text/plain', status: 'done', url: '/demo/handover.txt' },
]
export const wallPhotos: MediaFile[] = [
  up('w-1', 'first-light.jpg', 1_880_000, P.dawn, 900, 600), up('w-2', 'the-stacks.jpg', 2_200_000, P.vik, 700, 950), up('w-3', 'shore.jpg', 3_120_000, P.shore, 800, 800),
  up('w-4', 'lavender.jpg', 2_640_000, P.lavender, 700, 900), up('w-5', 'glacier.jpg', 1_740_000, P.glacier, 900, 560), up('w-6', 'kyoto.jpg', 2_010_000, P.kyoto, 700, 840),
]
export const paperFiles: MediaFile[] = [
  up('p-1', 'first-light.jpg', 1_880_000, P.dawn),
  { id: 'p-2', name: 'survey-2026.pdf', size: 640_000, type: 'application/pdf', status: 'done' },
  { ...up('p-3', 'winter-berth.jpg', 2_950_000, P.frost), status: 'refused', note: 'Too small: 320 × 240' },
]
export const listingLimits: MediaLimits = { minWidth: 400, minHeight: 400, noRepeats: true }
export const squareImages: MediaImages = { crop: 1, maxSize: 1024, type: 'image/webp', quality: 0.85 }
export const uploadInMalay: Partial<MediaWords> = {
  prompt: 'Letakkan foto di sini', choose: 'Pilih', dropNow: 'Lepaskan untuk menambah', each: 'sehingga {size} setiap satu', photos: 'foto', add: 'Tambah', remove: 'Buang {name}', stop: 'Hentikan {name}', undo: 'Buat asal', removed: '{name} dibuang',
  percent: '{p} daripada {size}', waiting: 'Menunggu', preparing: 'Menyediakan', total: '{done} daripada {all} selesai', left: 'kira-kira {time} lagi', pauseAll: 'Jeda', resume: 'Sambung', uploaded: '{name} dimuat naik', camera: 'Kamera', folder: 'Folder',
}
export const cameraOnly: MediaSource[] = ['folder', 'camera']

/** Stands in for a server: about two seconds a file, and it stops when told to. */
export const pretendSend: SendFile = (_file, { progress, signal }) => new Promise((done, fail) => {
  let p = 0
  const t = setInterval(() => { p += 0.05 + Math.random() * 0.06; progress(Math.min(1, p)); if (p >= 1) { clearInterval(t); done({ ok: true }) } }, 130)
  signal.addEventListener('abort', () => { clearInterval(t); fail(new Error('Stopped')) })
})
/** One that loses its connection the first time. */
const lost = new Set<string>()
export const shakySend: SendFile = (file, info) => (lost.has(info.id) ? pretendSend(file, info) : new Promise((_, fail) => { lost.add(info.id); info.progress(0.4); setTimeout(() => fail(new Error('The connection dropped')), 900) }))

export const newYear: number = /* @__PURE__ */ (() => { const d = new Date(); return new Date(d.getFullYear() + 1, 0, 1).getTime() })()

/** Stands in for your server, which makes the new key: same start, new characters. */
export const keyFromServer = (previous: string): string => {
  const at = previous.lastIndexOf('_') + 1
  return previous.slice(0, at) + Array.from({ length: previous.length - at }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random() * 31)]).join('')
}
/** An authenticator secret for the demo: yours comes from your server, one an account. */
export const demoSecret = 'JBSWY3DPEHPK3PXP'
