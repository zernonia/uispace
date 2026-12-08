// Hero, centred: an announcement pill, a headline whose words rise in one after another, a
// line of copy and two buttons over a soft grid.
import { store } from '../store'
import { onVisible } from './reveal'

export interface HeroAction { action: 'primary' | 'secondary' }
type Options = { badge?: string; title: string; subtitle?: string; primary?: string; secondary?: string; onAction?: (e: HeroAction) => void }

const words = (t: string) => (t ?? '').split(/\s+/).filter(Boolean).map((w, i) => ({ id: `${i}-${w}`, word: w, index: i }))

export function createHeroCentered(options: Options) {
  let opts = options
  let stop = () => {}
  const s = store({ badge: options.badge ?? '', title: options.title ?? '', words: words(options.title), subtitle: options.subtitle ?? '', primary: options.primary ?? 'Get started', secondary: options.secondary ?? '', visible: false })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => s.set({ visible: true }), 0.1)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setBadge: (v: string | undefined) => s.set({ badge: v ?? '' }),
    setTitle: (v: string) => s.set({ title: v ?? '', words: words(v) }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPrimary: (v: string | undefined) => s.set({ primary: v ?? 'Get started' }),
    setSecondary: (v: string | undefined) => s.set({ secondary: v ?? '' }),
    act(action: 'primary' | 'secondary') {
      opts.onAction?.({ action })
    },
    destroy() {
      stop()
    },
  }
}
