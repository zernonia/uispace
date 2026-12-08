// A call-to-action banner: a bold panel with a glow that follows the pointer, a line of copy
// and two buttons, rising in when it scrolls into view.
import { store } from '../store'
import { onVisible } from './reveal'

type Options = { title: string; subtitle?: string; primary?: string; secondary?: string; onAction?: (e: { action: 'primary' | 'secondary' }) => void }

export function createCtaBanner(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let stop = () => {}
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', primary: options.primary ?? 'Get started', secondary: options.secondary ?? '', visible: false })
  const onMove = (e: PointerEvent) => {
    const panel = root?.querySelector<HTMLElement>('[data-slot="cta-banner-panel"]')
    if (!panel) return
    const r = panel.getBoundingClientRect()
    panel.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    panel.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointermove', onMove)
      stop = onVisible(el, () => s.set({ visible: true }))
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPrimary: (v: string | undefined) => s.set({ primary: v ?? 'Get started' }),
    setSecondary: (v: string | undefined) => s.set({ secondary: v ?? '' }),
    act(action: 'primary' | 'secondary') {
      opts.onAction?.({ action })
    },
    destroy() {
      stop()
      root?.removeEventListener('pointermove', onMove)
    },
  }
}
