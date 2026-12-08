// An announcement bar for the top of a page: a tag with a sheen, a line and a link. Closing it
// folds the bar away before it reports the dismissal.
import { store } from '../store'

type Options = { tag?: string; text: string; link?: string; persistent?: boolean; onAction?: (e: { link: string }) => void; onDismiss?: (e: { text: string }) => void }

export function createBannerAnnouncement(options: Options) {
  let opts = options
  let timer: ReturnType<typeof setTimeout> | undefined
  const s = store({ tag: options.tag ?? '', text: options.text ?? '', link: options.link ?? '', persistent: !!options.persistent, closing: false, closed: false })
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTag: (v: string | undefined) => s.set({ tag: v ?? '' }),
    setText: (v: string) => s.set({ text: v ?? '' }),
    setLink: (v: string | undefined) => s.set({ link: v ?? '' }),
    setPersistent: (v: boolean | undefined) => s.set({ persistent: !!v }),
    act() {
      opts.onAction?.({ link: s.getState().link })
    },
    dismiss() {
      if (s.getState().closing) return
      s.set({ closing: true })
      const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380
      timer = setTimeout(() => {
        s.set({ closed: true })
        opts.onDismiss?.({ text: s.getState().text })
      }, ms)
    },
    /** Bring a dismissed bar back. */
    show() {
      clearTimeout(timer)
      s.set({ closing: false, closed: false })
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
