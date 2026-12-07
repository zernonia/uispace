// Scramble text: letters churn through random glyphs and settle left to right into the
// text, when it first shows, when it changes, and on hover.
import { store } from '../store'

export interface ScrambleTextState { chars: { key: string; char: string; settled: boolean }[]; text: string }

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?<>/'

export function createScrambleText(options: { text: string }) {
  let text = options.text ?? ''
  const make = (settledUpTo: number, src = text): ScrambleTextState => ({
    text: src,
    chars: [...src].map((c, i) => ({
      key: String(i),
      char: i < settledUpTo || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      settled: i < settledUpTo || c === ' ',
    })),
  })
  const s = store<ScrambleTextState>(make(Infinity))
  let frame = 0
  let root: HTMLElement | undefined
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const play = () => {
    cancelAnimationFrame(frame)
    if (still.matches) return s.set(make(Infinity))
    const start = performance.now()
    const perChar = 28
    const tick = (now: number) => {
      const upTo = Math.floor((now - start - 120) / perChar)
      s.set(make(upTo))
      frame = upTo <= text.length ? requestAnimationFrame(tick) : 0
    }
    frame = requestAnimationFrame(tick)
  }
  return {
    ...s,
    mount(el: HTMLElement) {
      root = el
      el.addEventListener('pointerenter', play)
      play()
    },
    setText(next: string) {
      if ((next ?? '') === text) return
      text = next ?? ''
      play()
    },
    destroy() {
      cancelAnimationFrame(frame)
      root?.removeEventListener('pointerenter', play)
    },
  }
}
