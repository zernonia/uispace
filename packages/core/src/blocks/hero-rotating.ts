// Hero with a rotating word: the end of the headline cycles through a list, each word rolling
// up and out as the next rolls in, while the width eases to fit it.
import { store } from '../store'
import { onVisible } from './reveal'

type Options = { title: string; words: string[]; subtitle?: string; primary?: string; secondary?: string; interval?: number; onAction?: (e: { action: 'primary' | 'secondary' }) => void }

export function createHeroRotating(options: Options) {
  let opts = options
  let words = options.words ?? []
  let index = 0
  let prev = -1
  let timer: ReturnType<typeof setInterval> | undefined
  let stop = () => {}
  const list = () => words.map((w, i) => ({ id: `${i}-${w}`, text: w, active: i === index, leaving: i === prev }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', primary: options.primary ?? 'Get started', secondary: options.secondary ?? '', words: list(), current: words[0] ?? '', visible: false })
  const sync = () => s.set({ words: list(), current: words[index] ?? '' })
  const start = () => {
    clearInterval(timer)
    if (words.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => {
      prev = index
      index = (index + 1) % words.length
      sync()
    }, opts.interval ?? 2200)
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => {
        s.set({ visible: true })
        start()
      }, 0.1)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setWords(v: string[]) {
      words = v ?? []
      index = 0
      prev = -1
      sync()
      if (s.getState().visible) start()
    },
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPrimary: (v: string | undefined) => s.set({ primary: v ?? 'Get started' }),
    setSecondary: (v: string | undefined) => s.set({ secondary: v ?? '' }),
    setInterval(v: number | undefined) {
      opts = { ...opts, interval: v }
      if (s.getState().visible) start()
    },
    act(action: 'primary' | 'secondary') {
      opts.onAction?.({ action })
    },
    destroy() {
      stop()
      clearInterval(timer)
    },
  }
}
