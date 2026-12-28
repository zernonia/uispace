// What a page can find out about a film, a sound or a picture without sending it anywhere, and cutting a film.
export interface MediaFacts { width?: number; height?: number; seconds?: number }
export const isPhoto = (t: string) => /^image\/(jpeg|png|webp|avif|gif|bmp|svg\+xml)$/.test(t)

/** Measures a photo, a film or a sound: its size in pixels and how long it is. */
export async function measureMedia(file: Blob): Promise<MediaFacts> {
  if (file.type.startsWith('image/')) { const b = await createImageBitmap(file).catch(() => null); if (!b) return {}; const facts = { width: b.width, height: b.height }; b.close(); return facts }
  if (!/^(video|audio)\//.test(file.type)) return {}
  const el = document.createElement(file.type.startsWith('video/') ? 'video' : 'audio') as HTMLVideoElement, url = URL.createObjectURL(file)
  try {
    el.preload = 'metadata'
    el.src = url
    await new Promise<void>((ok, no) => { el.onloadedmetadata = () => ok(); el.onerror = () => no(new Error()); setTimeout(() => no(new Error()), 8000) })
    // A film just recorded doesn't know its length until it has been to the end.
    if (el.duration === Infinity) await new Promise<void>((ok) => { el.ontimeupdate = () => ok(); el.currentTime = 1e7; setTimeout(ok, 1500) })
    return { width: el.videoWidth || undefined, height: el.videoHeight || undefined, seconds: Number.isFinite(el.duration) ? el.duration : undefined }
  } catch { return {} } finally { el.removeAttribute('src'); URL.revokeObjectURL(url) }
}
/** The loudness of a sound over time, from 0 to 1, for drawing it. */
export async function soundShape(sound: Blob, bars = 64): Promise<number[]> {
  const ctx = new OfflineAudioContext(1, 1, 22050), data = (await ctx.decodeAudioData(await sound.arrayBuffer())).getChannelData(0), step = Math.max(1, Math.floor(data.length / bars)), out: number[] = []
  for (let i = 0; i < bars; i++) { let sum = 0, n = 0; for (let k = i * step; k < (i + 1) * step && k < data.length; k += 8) { sum += data[k] * data[k]; n++ } out.push(Math.sqrt(sum / Math.max(1, n))) }
  const top = Math.max(...out, 0.001)
  return out.map((v) => Math.max(0.06, v / top))
}
/** The picture's own colour, more or less, as `rgb(…)`. */
export function mainColour(img: CanvasImageSource): string {
  const c = document.createElement('canvas'); c.width = c.height = 12
  const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0, 12, 12)
  const d = x.getImageData(0, 0, 12, 12).data
  let [r, g, b, n] = [0, 0, 0, 0]
  // Strong colours count for more than greys.
  for (let i = 0; i < d.length; i += 4) { const w = 0.08 + (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2])) / 255; r += d[i] * w; g += d[i + 1] * w; b += d[i + 2] * w; n += w }
  return `rgb(${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)})`
}
export const recordType = (kind: 'video' | 'audio') => (typeof MediaRecorder === 'undefined' ? '' : ((kind === 'video' ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'] : ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']).find((t) => MediaRecorder.isTypeSupported(t)) ?? ''))
export const canCut = () => !!recordType('video') && typeof HTMLCanvasElement !== 'undefined' && 'captureStream' in HTMLCanvasElement.prototype

/**
 * Cuts a film to the part from `start` to `end`, in seconds, in the browser. It plays that part once and
 * records it, so it takes as long as the part is.
 */
export async function cutFilm(film: Blob, start: number, end: number, { progress, signal }: { progress?: (p: number) => void; signal?: AbortSignal } = {}): Promise<Blob> {
  const el = document.createElement('video'), url = URL.createObjectURL(film), type = recordType('video')
  if (!type) throw new Error('This browser can’t cut films')
  let sound: AudioContext | undefined
  try {
    el.src = url
    el.playsInline = true
    el.preload = 'auto'
    await new Promise<void>((ok, no) => { el.onloadeddata = () => ok(); el.onerror = () => no(new Error('This film couldn’t be opened')) })
    const c = document.createElement('canvas'), ctx = c.getContext('2d')!
    c.width = el.videoWidth; c.height = el.videoHeight
    await new Promise<void>((ok) => { el.onseeked = () => ok(); el.currentTime = Math.max(0.001, start) })
    ctx.drawImage(el, 0, 0)
    const stream = c.captureStream(30)
    // Its sound goes to the recording and not to the room.
    try { sound = new AudioContext(); const out = sound.createMediaStreamDestination(); sound.createMediaElementSource(el).connect(out); for (const t of out.stream.getAudioTracks()) stream.addTrack(t) } catch { el.muted = true }
    const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: Math.min(12e6, Math.max(2e6, c.width * c.height * 4)) }), parts: Blob[] = []
    rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data) }
    await new Promise<void>((ok, no) => {
      const over = () => { if (rec.state !== 'inactive') rec.stop(); el.pause() }
      rec.onstop = () => (signal?.aborted ? no(new DOMException('Stopped', 'AbortError')) : ok())
      signal?.addEventListener('abort', over)
      const draw = () => {
        if (rec.state === 'inactive') return
        ctx.drawImage(el, 0, 0)
        progress?.(Math.min(1, (el.currentTime - start) / (end - start)))
        if (el.currentTime >= end || el.ended) over()
        else requestAnimationFrame(draw)
      }
      rec.start(250)
      el.play().then(draw, no)
    })
    return new Blob(parts, { type: type.split(';')[0] })
  } finally { el.removeAttribute('src'); URL.revokeObjectURL(url); void sound?.close() }
}
