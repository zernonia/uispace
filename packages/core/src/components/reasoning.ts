// Reasoning: an AI model's thinking, folded away. While it streams, the label shimmers
// ("Thinking…") and the panel is open; when it ends, it says how long it took and folds
// itself closed. Click to open it again.
import { store } from '../store'

export function createReasoning(options: { text: string; streaming?: boolean; duration?: number }) {
  let started = options.streaming ? Date.now() : 0
  let seconds = options.duration ?? 0
  let tick: ReturnType<typeof setInterval> | undefined
  let fold: ReturnType<typeof setTimeout> | undefined
  const label = (streaming: boolean) => (streaming ? 'Thinking…' : seconds > 0 ? `Thought for ${seconds} second${seconds === 1 ? '' : 's'}` : 'Thought for a moment')
  const s = store({ text: options.text ?? '', streaming: !!options.streaming, open: !!options.streaming, label: label(!!options.streaming) })
  const startTick = () => {
    clearInterval(tick)
    tick = setInterval(() => {
      seconds = Math.max(1, Math.round((Date.now() - started) / 1000))
    }, 250)
  }
  if (options.streaming) startTick()
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setText(next: string) {
      s.set({ text: next ?? '' })
    },
    setDuration(next: number | undefined) {
      if (next !== undefined) {
        seconds = next
        s.set({ label: label(s.getState().streaming) })
      }
    },
    setStreaming(next: boolean | undefined) {
      const streaming = !!next
      if (streaming === s.getState().streaming) return
      clearTimeout(fold)
      if (streaming) {
        started = Date.now()
        seconds = 0
        startTick()
        s.set({ streaming, open: true, label: label(true) })
      } else {
        clearInterval(tick)
        if (started) seconds = Math.max(1, Math.round((Date.now() - started) / 1000))
        s.set({ streaming, label: label(false) })
        // Fold away a moment after it finishes, so the answer takes the stage.
        fold = setTimeout(() => s.set({ open: false }), 700)
      }
    },
    toggle() {
      clearTimeout(fold)
      s.set({ open: !s.getState().open })
    },
    destroy() {
      clearInterval(tick)
      clearTimeout(fold)
    },
  }
}
