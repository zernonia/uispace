// A cookie notice: accept, reject, or open the choices to switch each kind on or off. The
// choices slide open under the message, and once decided the card drops away.
import { store } from '../store'

export interface CookieKind { id: string; label: string; text: string; required?: boolean; on?: boolean }
type Options = { title: string; text: string; kinds: CookieKind[]; onDecide?: (e: { accepted: string[] }) => void }

export function createCookieConsent(options: Options) {
  let opts = options
  let kinds = options.kinds ?? []
  let on = new Set(kinds.filter((k) => k.required || k.on).map((k) => k.id))
  let timer: ReturnType<typeof setTimeout> | undefined
  const view = () => kinds.map((k) => ({ ...k, required: !!k.required, on: on.has(k.id) }))
  const s = store({ title: options.title ?? '', text: options.text ?? '', kinds: view(), open: false, leaving: false, decided: false })
  const decide = (accepted: string[]) => {
    on = new Set(accepted)
    s.set({ kinds: view(), leaving: true })
    timer = setTimeout(() => s.set({ decided: true }), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 400)
    opts.onDecide?.({ accepted })
  }
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setText: (v: string) => s.set({ text: v ?? '' }),
    setKinds(v: CookieKind[]) {
      kinds = v ?? []
      on = new Set(kinds.filter((k) => k.required || k.on).map((k) => k.id))
      s.set({ kinds: view() })
    },
    customize() {
      s.set({ open: !s.getState().open })
    },
    flip(id: string) {
      if (kinds.find((k) => k.id === id)?.required) return
      if (on.has(id)) on.delete(id)
      else on.add(id)
      s.set({ kinds: view() })
    },
    acceptAll: () => decide(kinds.map((k) => k.id)),
    rejectAll: () => decide(kinds.filter((k) => k.required).map((k) => k.id)),
    save: () => decide(kinds.filter((k) => on.has(k.id)).map((k) => k.id)),
    /** Show the notice again, for a "cookie settings" link. */
    reopen() {
      clearTimeout(timer)
      s.set({ decided: false, leaving: false, open: true })
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
