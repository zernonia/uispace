// Hero with the product in it: a tight headline with one phrase underlined by hand, the
// copy and buttons, then a window of the real app that rises and un-tilts as it scrolls in,
// its rows arriving one after another.
import { store } from '../store'
import { onVisible } from './reveal'
import { appView, type AppScreen } from './app-screen'
export type { AppScreen, AppRow, AppStat, AppTone } from './app-screen'

export interface HeroAction { action: 'primary' | 'secondary' }
type Options = { badge?: string; title: string; highlight?: string; subtitle?: string; primary?: string; secondary?: string; note?: string; app: AppScreen; onAction?: (e: HeroAction) => void }

/** The headline split around the highlighted phrase. */
function split(title: string, mark: string | undefined) {
  const t = title ?? ''
  const at = mark ? t.indexOf(mark) : -1
  if (!mark || at < 0) return { before: t, mark: '', after: '' }
  return { before: t.slice(0, at), mark, after: t.slice(at + mark.length) }
}

export function createHeroProduct(options: Options) {
  let opts = options
  let stop = () => {}
  const s = store({
    badge: options.badge ?? '',
    title: options.title ?? '',
    ...split(options.title, options.highlight),
    subtitle: options.subtitle ?? '',
    primary: options.primary ?? 'Get started',
    secondary: options.secondary ?? '',
    note: options.note ?? '',
    app: appView(options.app),
    visible: false,
  })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => s.set({ visible: true }), 0.05)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setBadge: (v: string | undefined) => s.set({ badge: v ?? '' }),
    setTitle(v: string) {
      opts = { ...opts, title: v }
      s.set({ title: v ?? '', ...split(v, opts.highlight) })
    },
    setHighlight(v: string | undefined) {
      opts = { ...opts, highlight: v }
      s.set(split(opts.title, v))
    },
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPrimary: (v: string | undefined) => s.set({ primary: v ?? 'Get started' }),
    setSecondary: (v: string | undefined) => s.set({ secondary: v ?? '' }),
    setNote: (v: string | undefined) => s.set({ note: v ?? '' }),
    setApp: (v: AppScreen) => s.set({ app: appView(v) }),
    act(action: 'primary' | 'secondary') {
      opts.onAction?.({ action })
    },
    destroy() {
      stop()
    },
  }
}
