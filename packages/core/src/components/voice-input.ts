// Voice input: press the microphone, talk, and see your voice as it is heard, with the words
// arriving live where the browser can transcribe (Chrome, Edge and Safari). The sound stays in
// the page: it is only measured to draw the bars. Browsers may send speech to their own service
// to turn it into words; `transcribe: false` turns that off.
import { store } from '../store'

type Options = {
  language?: string
  transcribe?: boolean
  text?: string
  placeholder?: string
  sample?: string
  onStart?: (e: object) => void
  onStop?: (e: { text: string; seconds: number }) => void
  onCancel?: (e: object) => void
  onError?: (e: { reason: 'blocked' | 'missing' }) => void
}
interface Recognition { lang: string; continuous: boolean; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void; onend: () => void; start(): void; stop(): void }
const GAP = 5 // px from one bar to the next

export function createVoiceInput(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let stream: MediaStream | undefined
  let audio: AudioContext | undefined
  let analyser: AnalyserNode | undefined
  let speech: Recognition | undefined
  let frame = 0
  let began = 0
  let drawn = 0
  let run = 0 // each listen has a number, so a late permission answer can't start an old one
  let levels: number[] = []
  let heard = ''
  const s = store({ phase: 'idle' as string, on: false, wait: false, text: '', said: '', next: '', time: '0:00', hint: options.placeholder ?? 'Tap to speak', error: '', label: 'Start speaking' })
  const canvas = () => root?.querySelector<HTMLCanvasElement>('canvas') ?? null
  const words = (text: string, interim = '') => {
    heard = `${text} ${interim}`.trim()
    s.set({ said: text.trim(), next: interim.trim(), text: heard })
    requestAnimationFrame(() => { const t = root?.querySelector('[data-slot="voice-input-words"]'); if (t) t.scrollTop = t.scrollHeight })
  }
  const level = (t: number) => {
    if (opts.sample !== undefined) {
      // A made-up voice: syllables, with a breath between phrases.
      const k = t / 1000
      const breath = Math.sin(k * 1.35) > -0.72 ? 1 : 0.06
      return breath * Math.abs(Math.sin(k * 9.1) * 0.55 + Math.sin(k * 14.7 + 1) * 0.3 + Math.sin(k * 23) * 0.15) * (0.8 + 0.4 * Math.sin(k * 2.3)) * 1.25
    }
    if (!analyser) return 0
    const data = new Uint8Array(analyser.fftSize)
    analyser.getByteTimeDomainData(data)
    let sum = 0
    for (const v of data) sum += ((v - 128) / 128) ** 2
    return Math.min(1, Math.sqrt(sum / data.length) * 4.2)
  }
  const draw = (shift: number) => {
    const c = canvas()
    const g = c?.getContext('2d')
    if (!c || !g) return
    const w = c.clientWidth
    const h = c.clientHeight
    const dpr = Math.min(2, devicePixelRatio || 1)
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr) }
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, w, h)
    g.fillStyle = getComputedStyle(c).color
    const n = Math.ceil(w / GAP) + 1
    for (let i = 0; i < n; i++) {
      const v = levels[levels.length - 1 - i]
      const x = w - i * GAP - shift
      const tall = v === undefined ? 2 : Math.max(2.5, Math.min(1, v) * h)
      g.globalAlpha = (v === undefined ? 0.3 : 1) * Math.min(1, Math.max(0, x / 28))
      g.beginPath()
      g.roundRect(x - 3, (h - tall) / 2, 3, tall, 1.5)
      g.fill()
    }
    g.globalAlpha = 1
  }
  const loop = (t: number) => {
    frame = requestAnimationFrame(loop)
    began ||= t
    const secs = (t - began) / 1000
    if (t - drawn > 60) {
      drawn = t
      levels.push(level(t))
      if (levels.length > 400) levels = levels.slice(-300)
      const time = `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`
      if (time !== s.getState().time) s.set({ time })
      root?.style.setProperty('--level', (levels.at(-1) ?? 0).toFixed(2))
      if (opts.sample) {
        const all = opts.sample.split(' ')
        const k = Math.min(all.length, Math.floor(secs * 2.6))
        const sure = Math.max(0, k - 3)
        const said = all.slice(0, k === all.length ? k : sure).join(' ')
        const next = k === all.length ? '' : all.slice(sure, k).join(' ')
        if (said !== s.getState().said || next !== s.getState().next) words(said, next)
      }
    }
    draw(matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ((t - drawn) / 60) * GAP)
  }
  const quiet = () => {
    run++
    cancelAnimationFrame(frame)
    frame = 0
    stream?.getTracks().forEach((t) => t.stop())
    void audio?.close().catch(() => {})
    if (speech) { speech.onend = () => {}; try { speech.stop() } catch { /* already stopped */ } }
    stream = audio = analyser = speech = undefined
    root?.style.removeProperty('--level')
  }
  const listen = () => {
    levels = []
    began = 0
    s.set({ phase: 'on', on: true, wait: false, error: '', label: 'Stop and use this' })
    opts.onStart?.({})
    frame = requestAnimationFrame(loop)
    const R = (globalThis as unknown as Record<string, new () => Recognition>).SpeechRecognition ?? (globalThis as unknown as Record<string, new () => Recognition>).webkitSpeechRecognition
    if (opts.sample !== undefined || opts.transcribe === false || opts.text !== undefined || !R) return
    speech = new R()
    const mine = speech
    speech.lang = opts.language ?? document.documentElement.lang ?? 'en'
    speech.continuous = true
    speech.interimResults = true
    let kept = ''
    let sure = ''
    speech.onresult = (e) => {
      sure = ''
      let rest = ''
      for (const r of Array.from(e.results)) { if (r.isFinal) sure += r[0].transcript; else rest += r[0].transcript }
      words(kept + sure, rest)
    }
    // Browsers end it after a silence: carry on while the microphone is still on.
    speech.onend = () => { if (speech !== mine) return; kept += `${sure} `; sure = ''; try { mine.start() } catch { /* starting already */ } }
    try { speech.start() } catch { /* no recognition here */ }
  }
  const start = async () => {
    const st = s.getState()
    if (st.on || st.wait) return
    words('')
    s.set({ time: '0:00', error: '' })
    if (opts.sample !== undefined) return listen()
    const mine = ++run
    s.set({ phase: 'wait', wait: true, label: 'Waiting for the microphone' })
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('no microphone'), { name: 'NotFoundError' })
      const got = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (mine !== run) return got.getTracks().forEach((t) => t.stop())
      stream = got
      audio = new AudioContext()
      analyser = audio.createAnalyser()
      analyser.fftSize = 512
      audio.createMediaStreamSource(stream).connect(analyser)
      listen()
    } catch (e) {
      if (mine !== run) return
      const missing = (e as Error).name === 'NotFoundError'
      s.set({ phase: 'idle', wait: false, on: false, label: 'Start speaking', error: missing ? 'No microphone found.' : 'The microphone is blocked. Allow it in your browser and try again.' })
      opts.onError?.({ reason: missing ? 'missing' : 'blocked' })
    }
  }
  const end = () => { quiet(); s.set({ phase: 'idle', on: false, wait: false, label: 'Start speaking' }) }
  const stop = () => {
    if (!s.getState().on) return
    const seconds = began ? Math.round((performance.now() - began) / 100) / 10 : 0
    const text = opts.text ?? heard
    end()
    if (opts.text === undefined) words(text)
    opts.onStop?.({ text, seconds })
  }
  const cancel = () => { if (!s.getState().on && !s.getState().wait) return; end(); words(''); opts.onCancel?.({}) }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && (s.getState().on || s.getState().wait)) { e.preventDefault(); cancel() } }
  return {
    ...s,
    mount(el?: HTMLElement) { root = el; el?.addEventListener('keydown', onKey) },
    setOptions(next: Partial<Options>) { opts = { ...opts, onStart: next.onStart ?? opts.onStart, onStop: next.onStop ?? opts.onStop, onCancel: next.onCancel ?? opts.onCancel, onError: next.onError ?? opts.onError } },
    setLanguage(language: string | undefined) { opts = { ...opts, language } },
    setTranscribe(transcribe: boolean | undefined) { opts = { ...opts, transcribe } },
    /** Your own live transcript, from a speech service. */
    setText(text: string | undefined) { opts = { ...opts, text }; if (text !== undefined) words(text) },
    setPlaceholder(v: string | undefined) { s.set({ hint: v ?? 'Tap to speak' }) },
    setSample(sample: string | undefined) { opts = { ...opts, sample } },
    /** Ask for the microphone and start listening. */
    listen: start,
    /** Start, or stop and keep the words. */
    toggle() { if (s.getState().on) stop(); else if (s.getState().wait) cancel(); else void start() },
    finish: stop,
    /** Stop and throw the words away. */
    cancel,
    destroy() { quiet(); root?.removeEventListener('keydown', onKey) },
  }
}
