// Waveform trimmer: two handles on a sound's own waveform. Keep what is between them or cut it out,
// hear exactly that, looped if you like, and take the result as a WAV file.
import { store } from '../store'
import { clamp } from '../physics'

export type TrimChange = { start: number; end: number; cut: boolean; length: number }
type Options = { src: string | Blob; name?: string; start?: number; end?: number; cut?: boolean; loop?: boolean; minLength?: number; onChange?: (e: TrimChange) => void; onSave?: (e: TrimChange & { file: Blob; name: string }) => void }

const BARS = 96
const fmt = (s: number) => `${Math.floor(s / 60)}:${(Math.floor((s % 60) * 100) / 100).toFixed(2).padStart(5, '0')}`

/** The part kept, as samples: between start and end, or everything else, joined over a few ms. */
export function trimSamples(channel: Float32Array, rate: number, start: number, end: number, cut = false) {
  const a = clamp(Math.round(start * rate), 0, channel.length), b = clamp(Math.round(end * rate), a, channel.length)
  if (!cut) return channel.slice(a, b)
  const fade = Math.min(Math.round(rate * 0.004), a, channel.length - b), out = new Float32Array(channel.length - (b - a) - fade)
  out.set(channel.subarray(0, a - fade))
  // The two edges cross over, so the join doesn't click.
  for (let i = 0; i < fade; i++) { const k = i / fade; out[a - fade + i] = channel[a - fade + i] * (1 - k) + channel[b + i] * k }
  out.set(channel.subarray(b + fade), a)
  return out
}
/** Samples as a 16-bit WAV file. */
export function toWav(channels: Float32Array[], rate: number) {
  const n = channels[0]?.length ?? 0, c = channels.length, v = new DataView(new ArrayBuffer(44 + n * c * 2)), s = (at: number, t: string) => { for (let i = 0; i < t.length; i++) v.setUint8(at + i, t.charCodeAt(i)) }
  s(0, 'RIFF'); v.setUint32(4, 36 + n * c * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, c, true)
  v.setUint32(24, rate, true); v.setUint32(28, rate * c * 2, true); v.setUint16(32, c * 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * c * 2, true)
  for (let i = 0, at = 44; i < n; i++) for (const ch of channels) { const x = clamp(ch[i], -1, 1); v.setInt16(at, x < 0 ? x * 32768 : x * 32767, true); at += 2 }
  return new Blob([v.buffer as ArrayBuffer], { type: 'audio/wav' })
}

export function createWaveformTrimmer(options: Options) {
  let opts = options
  let root: HTMLElement | undefined, sound: AudioBuffer | undefined, ctx: AudioContext | undefined, node: AudioBufferSourceNode | undefined
  let start = options.start ?? 0, end = options.end ?? 0, cut = !!options.cut, loop = options.loop !== false, holding: '' | 'start' | 'end' | 'body' = '', status: 'loading' | 'ready' | 'failed' = 'loading'
  let path = '', load = 0, began = 0, from = 0, head = 0, frame = 0, playing = false, off = () => {}, tail: ReturnType<typeof setTimeout> | undefined
  const full = () => sound?.duration ?? 0, least = () => Math.min(opts.minLength ?? 0.2, full()), pc = (t: number) => `${(full() ? (t / full()) * 100 : 0).toFixed(3)}%`
  const length = () => (cut ? full() - (end - start) : end - start)
  const view = () => {
    const d = full()
    return {
      status, name: opts.name ?? 'Sound', path, cut, mode: cut ? 'cut' : 'keep', loop, playing, holding, ready: status === 'ready',
      a: pc(start), b: pc(end), start: fmt(start), end: fmt(end), length: fmt(Math.max(0, length())), full: fmt(d),
      startNow: Math.round(start * 100) / 100, endNow: Math.round(end * 100) / 100, startMax: Math.round((end - least()) * 100) / 100, endMin: Math.round((start + least()) * 100) / 100, max: Math.round(d * 100) / 100,
      startText: `${start.toFixed(2)} seconds`, endText: `${end.toFixed(2)} seconds`, message: status === 'failed' ? 'This sound could not be read.' : 'Reading the sound…',
      summary: status === 'ready' ? `${opts.name ?? 'Sound'}: ${cut ? 'cutting out' : 'keeping'} ${start.toFixed(1)} to ${end.toFixed(1)} of ${d.toFixed(1)} seconds` : (opts.name ?? 'Sound'),
    }
  }
  const s = store(view())
  const refresh = () => s.set(view())
  const change = (): TrimChange => ({ start, end, cut, length: length() })
  const paint = () => root?.style.setProperty('--head', pc(head))
  const stop = () => { cancelAnimationFrame(frame); clearTimeout(tail); if (node) { node.onended = null; try { node.stop() } catch { /* not started */ } node.disconnect(); node = undefined } if (playing) { playing = false; refresh() } }
  /** What you would get: the piece itself, or the sound with the piece gone. */
  const result = () => {
    const b = sound!, list = Array.from({ length: b.numberOfChannels }, (_, i) => trimSamples(b.getChannelData(i), b.sampleRate, start, end, cut))
    return list
  }
  const tick = () => {
    if (!ctx || !playing) return
    const len = Math.max(0.01, length()), t = from + (ctx.currentTime - began), at = loop ? t % len : Math.min(t, len)
    head = cut ? (at < start ? at : at + (end - start)) : start + at
    paint()
    frame = requestAnimationFrame(tick)
  }
  const play = (at = 0) => {
    if (!sound || length() < 0.02) return
    stop()
    ctx ??= new AudioContext()
    void ctx.resume()
    const list = result(), buf = ctx.createBuffer(list.length, list[0].length, sound.sampleRate)
    list.forEach((c, i) => buf.copyToChannel(c as Float32Array<ArrayBuffer>, i))
    node = ctx.createBufferSource()
    node.buffer = buf
    node.loop = loop
    node.connect(ctx.destination)
    from = clamp(at, 0, buf.duration)
    began = ctx.currentTime
    node.start(0, from)
    node.onended = () => { stop(); head = start; paint() }
    playing = true
    refresh()
    tick()
  }
  /** After a handle moved while playing: start again from there, once the hand rests. */
  const again = () => { if (playing) { clearTimeout(tail); tail = setTimeout(() => play(0), 90) } }
  const put = (a: number, b: number, tell = true) => {
    const d = full(), m = least()
    start = clamp(a, 0, Math.max(0, d - m))
    end = clamp(b, Math.min(d, start + m), d)
    if (!playing) { head = start; paint() }
    refresh()
    if (tell) { opts.onChange?.(change()); again() }
  }
  const draw = (b: AudioBuffer) => {
    const d = b.getChannelData(0), n = Math.max(1, Math.floor(d.length / BARS)), tops: number[] = []
    for (let i = 0; i < BARS; i++) { let sum = 0, top = 0, k = 0; for (let j = i * n; j < (i + 1) * n && j < d.length; j += 4) { const x = Math.abs(d[j]); sum += x * x; k++; if (x > top) top = x } tops.push(Math.sqrt(sum / Math.max(1, k)) * 0.75 + top * 0.25) }
    const most = Math.max(...tops, 0.001)
    path = tops.map((t, i) => { const h = Math.max(1.5, (t / most) ** 0.8 * 44); return `M${i + 0.5} ${(50 - h).toFixed(1)}V${(50 + h).toFixed(1)}` }).join('')
  }
  const open = async () => {
    const mine = ++load, src = opts.src
    stop()
    status = 'loading'
    refresh()
    if (!src) return
    try {
      const bytes = await (typeof src === 'string' ? (await fetch(src)).arrayBuffer() : src.arrayBuffer())
      // An offline context only decodes: no permission or press is needed for that.
      const b = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(bytes)
      if (mine !== load) return
      sound = b
      draw(b)
      status = 'ready'
      put(opts.start ?? 0, opts.end ?? b.duration, false)
    } catch { if (mine === load) { status = 'failed'; refresh() } }
  }
  const api = {
    ...s,
    toggle() { if (playing) stop(); else play(cut ? Math.max(0, start - 1.2) : 0) },
    toggleLoop() { loop = !loop; refresh(); if (playing) play(0) },
    /** "keep" what is between the handles, or "cut" it out. */
    mode(id: string) { const next = id === 'cut'; if (next === cut) return; cut = next; refresh(); opts.onChange?.(change()); again() },
    /** Set both ends, in seconds. */
    trim(a: number, b: number) { put(a, b) },
    /** The result as a WAV file, through the save event. */
    save() { if (sound) opts.onSave?.({ ...change(), file: toWav(result(), sound.sampleRate), name: `${(opts.name ?? 'sound').replace(/\.\w+$/, '')}.wav` }) },
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      const track = el.querySelector<HTMLElement>('[data-slot="waveform-trimmer-track"]')!
      let grab: { x: number; a: number; b: number; w: number; moved: boolean } | null = null
      const at = (e: PointerEvent) => { const r = track.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1) * full() }
      const onDown = (e: PointerEvent) => {
        if (e.button || !sound) return
        const h = (e.target as Element).closest<HTMLElement>('[data-handle]')?.dataset.handle, t = at(e)
        holding = h === 'start' || h === 'end' ? h : t > start && t < end ? 'body' : ''
        grab = { x: e.clientX, a: start, b: end, w: track.offsetWidth, moved: false }
        track.setPointerCapture(e.pointerId)
        if (h) track.querySelector<HTMLElement>(`[data-handle="${h}"]`)?.focus({ preventScroll: true })
        e.preventDefault()
        refresh()
      }
      const onMove = (e: PointerEvent) => {
        if (!grab) return
        const d = ((e.clientX - grab.x) / grab.w) * full()
        if (!grab.moved && Math.abs(e.clientX - grab.x) < 3) return
        grab.moved = true
        if (holding === 'start') put(Math.min(grab.a + d, end - least()), end)
        else if (holding === 'end') put(start, Math.max(grab.b + d, start + least()))
        else if (holding === 'body') { const k = clamp(d, -grab.a, full() - grab.b); put(grab.a + k, grab.b + k) }
      }
      const onUp = (e: PointerEvent) => {
        if (!grab) return
        // A press without a drag listens from there.
        if (!grab.moved) { const t = at(e); if (cut ? t < start || t > end : t >= start && t <= end) play(cut ? (t < start ? t : t - (end - start)) : t - start) }
        grab = null
        holding = ''
        refresh()
      }
      const onKey = (e: KeyboardEvent) => {
        const h = (e.target as HTMLElement).dataset.handle
        if (!h) return
        const by = e.shiftKey ? 1 : 0.05, now = h === 'start' ? start : end
        const to = e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? now - by : e.key === 'ArrowRight' || e.key === 'ArrowUp' ? now + by : e.key === 'PageDown' ? now - 1 : e.key === 'PageUp' ? now + 1 : e.key === 'Home' ? 0 : e.key === 'End' ? full() : NaN
        if (e.key === ' ') { e.preventDefault(); api.toggle(); return }
        if (Number.isNaN(to)) return
        e.preventDefault()
        if (h === 'start') put(Math.min(to, end - least()), end)
        else put(start, Math.max(to, start + least()))
      }
      const on: [HTMLElement, string, (e: never) => void][] = [[track, 'pointerdown', onDown], [track, 'pointermove', onMove], [track, 'pointerup', onUp], [track, 'pointercancel', onUp], [track, 'keydown', onKey]]
      for (const [t, k, f] of on) t.addEventListener(k, f as EventListener)
      off = () => { for (const [t, k, f] of on) t.removeEventListener(k, f as EventListener) }
      void open()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange, onSave: next.onSave ?? opts.onSave } },
    setSrc(src: Options['src']) { if (src === opts.src) return; opts = { ...opts, src }; if (root) void open() },
    setName(name?: string) { opts = { ...opts, name }; refresh() },
    setStart(v?: number) { if (v === undefined || v === opts.start) return; opts = { ...opts, start: v }; if (sound) put(v, end, false) },
    setEnd(v?: number) { if (v === undefined || v === opts.end) return; opts = { ...opts, end: v }; if (sound) put(start, v, false) },
    setCut(v?: boolean) { if (v !== undefined && v !== cut) { cut = v; refresh(); again() } },
    setLoop(v?: boolean) { if (v !== undefined && v !== loop) { loop = v; refresh() } },
    setMinLength(minLength?: number) { opts = { ...opts, minLength } },
    destroy() { load++; stop(); off(); off = () => {}; void ctx?.close(); ctx = undefined; root = undefined },
  }
  return api
}
