// The camera, the microphone and the screen, as files. One recording at a time.
import { recordType } from './media-film'

export type CaptureKind = 'camera' | 'voice' | 'screen'
export interface CaptureView { kind: CaptureKind | ''; film: boolean; recording: boolean; live: boolean; time: string; error: string; many: boolean }
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const stamp = () => { const d = new Date(), p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}.${p(d.getMinutes())}.${p(d.getSeconds())}` }

export function createCapture(on: { change: () => void; file: (f: File) => void; find: (slot: string) => HTMLElement | null; words: () => { noCamera: string; noVoice: string; noScreen: string; photo: string; film: string; voice: string; screen: string } }) {
  let kind: CaptureKind | '' = ''
  let film = false
  let error = ''
  let live = false
  let many = false
  let facing: 'user' | 'environment' = 'environment'
  let stream: MediaStream | undefined
  let rec: MediaRecorder | undefined
  let began = 0
  let timer: ReturnType<typeof setInterval> | undefined
  let frame = 0
  let sound: AudioContext | undefined
  let turn = 0
  const levels: number[] = []
  const free = () => { clearInterval(timer); cancelAnimationFrame(frame); for (const t of stream?.getTracks() ?? []) t.stop(); stream = undefined; void sound?.close(); sound = undefined; live = false }
  const attach = () => { const v = on.find('media-upload-live') as HTMLVideoElement | null; if (v && stream && v.srcObject !== stream) { v.srcObject = stream; v.muted = true; v.playsInline = true; void v.play().catch(() => {}) } }
  /** The voice drawn as it comes in, newest at the end. */
  const listen = () => {
    if (!stream?.getAudioTracks().length) return
    sound = new AudioContext()
    const a = sound.createAnalyser(), buf = new Uint8Array(512)
    a.fftSize = 512
    sound.createMediaStreamSource(stream).connect(a)
    levels.length = 0
    let n = 0
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const c = on.find('media-upload-levels') as HTMLCanvasElement | null
      if (!c) return
      a.getByteTimeDomainData(buf)
      if (n++ % 4 === 0) { levels.push(Math.min(1, Math.max(...buf.map((v) => Math.abs(v - 128))) / 90)); if (levels.length > 90) levels.shift() }
      const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight
      if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d) }
      const x = c.getContext('2d')!
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.fillStyle = getComputedStyle(c).color
      levels.forEach((v, i) => { const bar = Math.max(3, v * h), at = w - (levels.length - i) * 6; if (at > -4) { x.beginPath(); x.roundRect(at, (h - bar) / 2, 3.5, bar, 2); x.fill() } })
    }
    draw()
  }
  const start = async () => {
    const mine = ++turn
    free()
    error = ''
    on.change()
    try {
      const m = navigator.mediaDevices, got = kind === 'screen' ? await m.getDisplayMedia({ video: true, audio: true }) : await m.getUserMedia(kind === 'voice' ? { audio: true } : { video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: film })
      if (mine !== turn) { for (const t of got.getTracks()) t.stop(); return }
      stream = got
      live = true
      many = kind === 'camera' && (await m.enumerateDevices()).filter((d) => d.kind === 'videoinput').length > 1
      // Stopped from the browser's own bar.
      if (kind === 'screen') got.getVideoTracks()[0].onended = () => (rec?.state === 'recording' ? api.stop() : api.close())
      if (kind === 'voice') listen()
      on.change()
      requestAnimationFrame(attach)
      if (kind !== 'camera') api.record()
    } catch { if (mine !== turn) return; if (kind === 'screen') { api.close(); return } error = kind === 'voice' ? on.words().noVoice : on.words().noCamera; on.change() }
  }
  const api = {
    view: (): CaptureView => ({ kind, film, recording: rec?.state === 'recording', live, time: clock(began ? (performance.now() - began) / 1000 : 0), error, many }),
    open(k: CaptureKind) { kind = k; film = false; began = 0; void start() },
    mode(f: boolean) { if (film === f || rec?.state === 'recording') return; film = f; void start() },
    flip() { facing = facing === 'user' ? 'environment' : 'user'; void start() },
    /** A photo, as the camera sees it. */
    shoot() {
      const v = on.find('media-upload-live') as HTMLVideoElement | null
      if (!v?.videoWidth) return
      const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d')!.drawImage(v, 0, 0)
      c.toBlob((b) => { if (b) on.file(new File([b], `${on.words().photo} ${stamp()}.jpg`, { type: 'image/jpeg' })) }, 'image/jpeg', 0.92)
    },
    record() {
      if (!stream || rec?.state === 'recording') return
      const type = recordType(kind === 'voice' ? 'audio' : 'video'), parts: Blob[] = [], word = on.words()[kind === 'voice' ? 'voice' : kind === 'screen' ? 'screen' : 'film'], name = `${word} ${stamp()}.${type.includes('mp4') ? (kind === 'voice' ? 'm4a' : 'mp4') : 'webm'}`
      const mine = rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined)
      mine.ondataavailable = (e) => { if (e.data.size) parts.push(e.data) }
      mine.onstop = () => { if (rec !== mine) return; rec = undefined; const keep = kind !== ''; api.close(); if (keep && parts.length) on.file(new File(parts, name, { type: (type || mine.mimeType).split(';')[0] })) }
      mine.start(250)
      began = performance.now()
      timer = setInterval(on.change, 250)
      on.change()
    },
    stop() { if (rec?.state === 'recording') rec.stop() },
    close() { turn++; const r = rec; if (r?.state === 'recording') { rec = undefined; r.stop() } free(); kind = ''; began = 0; error = ''; on.change() },
    attach,
  }
  return api
}
