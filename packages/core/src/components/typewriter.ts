// Typewriter: types a phrase, pauses, deletes it, and moves on to the next, with a
// blinking caret. Reduced motion shows each phrase whole.
import { store } from '../store'

export interface TypewriterState { text: string; typing: boolean }

export function createTypewriter(options: { words: string[]; speed?: number }) {
  let words = options.words ?? []
  const s = store<TypewriterState>({ text: '', typing: true })
  let timer: ReturnType<typeof setTimeout> | undefined
  let word = 0
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const step = (deleting: boolean) => {
    const target = words[word % Math.max(1, words.length)] ?? ''
    const text = s.getState().text
    const ms = 1000 / (options.speed ?? 14)
    if (still.matches) {
      s.set({ text: target, typing: false })
      word++
      timer = setTimeout(() => step(false), 2200)
      return
    }
    if (!deleting && text.length < target.length) {
      s.set({ text: target.slice(0, text.length + 1), typing: true })
      timer = setTimeout(() => step(false), ms * (0.6 + Math.random() * 0.8))
    } else if (!deleting) {
      s.set({ typing: false })
      timer = setTimeout(() => step(true), 1400)
    } else if (text.length > 0) {
      s.set({ text: text.slice(0, -1), typing: true })
      timer = setTimeout(() => step(true), ms * 0.45)
    } else {
      word++
      timer = setTimeout(() => step(false), 300)
    }
  }
  return {
    ...s,
    mount(_root?: HTMLElement) {
      step(false)
    },
    setWords(next: string[]) {
      if (next === words) return
      words = next ?? []
    },
    destroy: () => clearTimeout(timer),
  }
}
