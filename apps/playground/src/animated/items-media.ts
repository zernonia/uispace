// Demo data for the photo editor, media upload and flip counter.
import type { MediaFile, SendFile } from '@uispace/core/media-upload'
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

const up = (id: string, name: string, size: number, pic: string): MediaFile => ({ id, name, size, type: 'image/jpeg', status: 'done', url: photo(pic, 640, 480) })
export const listingPhotos: MediaFile[] = [
  up('m-1', 'from-the-quay.jpg', 2_410_000, P.barrel),
  up('m-2', 'first-light.jpg', 1_880_000, P.dawn),
  up('m-3', 'north-shore.jpg', 3_120_000, P.shore),
  { id: 'm-4', name: 'survey-2026.pdf', size: 640_000, type: 'application/pdf', status: 'done' },
  { id: 'm-5', name: 'winter-berth.jpg', size: 2_950_000, type: 'image/jpeg', status: 'refused', note: 'Too small: 320 × 240', url: photo(P.frost, 640, 480) },
]
export const paperFiles: MediaFile[] = /* @__PURE__ */ listingPhotos.slice(1, 4)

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
