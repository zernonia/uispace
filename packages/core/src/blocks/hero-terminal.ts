// Hero with a terminal: the install command types itself out when the section comes into view,
// and a copy button copies it, ticking to "Copied" for a moment.
import { store } from '../store'
import { onVisible } from './reveal'

type Options = { badge?: string; title: string; subtitle?: string; command: string; output?: string; primary?: string; onCopy?: (e: { command: string }) => void; onStart?: (e: { command: string }) => void }

export function createHeroTerminal(options: Options) {
  let opts = options
  let stop = () => {}
  let timer: ReturnType<typeof setInterval> | undefined
  let reset: ReturnType<typeof setTimeout> | undefined
  const s = store({ badge: options.badge ?? '', title: options.title ?? '', subtitle: options.subtitle ?? '', command: options.command ?? '', output: options.output ?? '', primary: options.primary ?? 'Get started', typed: '', done: false, copied: false, visible: false })
  const type = () => {
    clearInterval(timer)
    const full = s.getState().command
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return s.set({ typed: full, done: true })
    let n = 0
    s.set({ typed: '', done: false })
    timer = setInterval(() => {
      n++
      s.set({ typed: full.slice(0, n), done: n >= full.length })
      if (n >= full.length) clearInterval(timer)
    }, 42)
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => {
        s.set({ visible: true })
        setTimeout(type, 450)
      }, 0.2)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setBadge: (v: string | undefined) => s.set({ badge: v ?? '' }),
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setCommand(v: string) {
      if ((v ?? '') === s.getState().command) return
      s.set({ command: v ?? '' })
      if (s.getState().visible) type()
    },
    setOutput: (v: string | undefined) => s.set({ output: v ?? '' }),
    setPrimary: (v: string | undefined) => s.set({ primary: v ?? 'Get started' }),
    async copy() {
      const command = s.getState().command
      try {
        await navigator.clipboard?.writeText(command)
      } catch {}
      clearTimeout(reset)
      s.set({ copied: true, typed: command, done: true })
      clearInterval(timer)
      reset = setTimeout(() => s.set({ copied: false }), 1600)
      opts.onCopy?.({ command })
    },
    start() {
      opts.onStart?.({ command: s.getState().command })
    },
    destroy() {
      stop()
      clearInterval(timer)
      clearTimeout(reset)
    },
  }
}
