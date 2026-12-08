// Audio player: play and pause, a waveform you click or drag to seek (the played part fills
// as it plays), and the time. The bars are drawn from the source's name, so every track has
// its own shape without decoding the file.
import { store } from '../store'

export interface AudioPlayerState { playing: boolean; time: string; duration: string; bars: { id: number; h: number }[]; label: string; valueText: string; valueNow: number }

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')
function shape(seed: string, n = 56) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const rand = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296
  return Array.from({ length: n }, (_, i) => {
    const env = Math.sin((i / (n - 1)) * Math.PI) * 0.55 + 0.35
    return { id: i, h: Math.round((0.18 + env * (0.45 + rand() * 0.55)) * 100) }
  })
}

export function createAudioPlayer(options: { src: string; track?: string; onPlayChange?: (e: { playing: boolean }) => void }) {
  let opts = options
  const audio = typeof Audio !== 'undefined' ? new Audio() : undefined
  let root: HTMLElement | undefined
  let scrubbing = false
  const progress = () => (audio && audio.duration ? audio.currentTime / audio.duration : 0)
  const snap = (): Partial<AudioPlayerState> => ({ playing: !!audio && !audio.paused, time: fmt(audio?.currentTime ?? 0), duration: fmt(audio?.duration ?? NaN), valueText: `${fmt(audio?.currentTime ?? 0)} of ${fmt(audio?.duration ?? NaN)}`, valueNow: Math.round(progress() * 100) })
  const s = store<AudioPlayerState>({ playing: false, time: '0:00', duration: '0:00', bars: shape(options.src ?? ''), label: options.track ? `Seek in ${options.track}` : 'Seek', valueText: '0:00', valueNow: 0 })
  const paint = () => root?.style.setProperty('--audio-progress', String(progress()))
  let frame = 0
  const loop = () => {
    paint()
    const next = snap()
    if (next.time !== s.getState().time || next.playing !== s.getState().playing) s.set(next)
    if (audio && !audio.paused) frame = requestAnimationFrame(loop)
  }
  const sync = () => {
    s.set(snap())
    paint()
  }
  if (audio) {
    audio.preload = 'metadata'
    audio.src = options.src ?? ''
    audio.addEventListener('loadedmetadata', sync)
    audio.addEventListener('play', () => {
      sync()
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(loop)
      opts.onPlayChange?.({ playing: true })
    })
    audio.addEventListener('pause', () => {
      sync()
      opts.onPlayChange?.({ playing: false })
    })
    audio.addEventListener('ended', sync)
  }
  const seekTo = (fraction: number) => {
    if (!audio || !audio.duration) return
    audio.currentTime = Math.max(0, Math.min(1, fraction)) * audio.duration
    sync()
  }
  const wave = () => root?.querySelector<HTMLElement>('[data-slot="audio-player-wave"]')
  const at = (e: PointerEvent) => {
    const r = wave()!.getBoundingClientRect()
    return (e.clientX - r.left) / r.width
  }
  const onDown = (e: PointerEvent) => {
    if (!(e.target as Element).closest('[data-slot="audio-player-wave"]')) return
    scrubbing = true
    wave()!.setPointerCapture(e.pointerId)
    seekTo(at(e))
  }
  const onMove = (e: PointerEvent) => scrubbing && seekTo(at(e))
  const onUp = () => (scrubbing = false)
  const onKey = (e: KeyboardEvent) => {
    if (!(e.target as Element).closest('[data-slot="audio-player-wave"]') || !audio) return
    const step = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 5 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -5 : 0
    if (step) {
      e.preventDefault()
      audio.currentTime = Math.max(0, Math.min(audio.duration || 0, audio.currentTime + step))
      sync()
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      seekTo(e.key === 'Home' ? 0 : 1)
    }
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerdown', onDown)
      el?.addEventListener('pointermove', onMove)
      el?.addEventListener('pointerup', onUp)
      el?.addEventListener('keydown', onKey)
      paint()
    },
    setOptions(next: { onPlayChange?: (e: { playing: boolean }) => void }) {
      opts = { ...opts, ...next }
    },
    setSrc(next: string) {
      if (!audio || next === opts.src) return
      opts = { ...opts, src: next }
      audio.src = next
      s.set({ bars: shape(next), ...snap() })
      paint()
    },
    setTrack(next: string | undefined) {
      opts = { ...opts, track: next }
      s.set({ label: next ? `Seek in ${next}` : 'Seek' })
    },
    toggle() {
      if (!audio) return
      if (audio.paused) void audio.play().catch(() => sync())
      else audio.pause()
    },
    destroy() {
      cancelAnimationFrame(frame)
      audio?.pause()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerup', onUp)
      root?.removeEventListener('keydown', onKey)
    },
  }
}
