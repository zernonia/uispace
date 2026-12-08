// Login: email and password with a show / hide toggle, sign-in buttons for other providers,
// a loading state on submit and a shake when the details are wrong.
import { animate } from 'animejs'
import { store } from '../store'

type Options = { heading?: string; subtitle?: string; providers?: string[]; error?: string; loading?: boolean; onLogin?: (e: { email: string; password: string }) => void; onProvider?: (e: { provider: string }) => void; onLink?: (e: { link: 'forgot' | 'signup' }) => void }

export function createLoginCard(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  const s = store({ heading: options.heading ?? 'Welcome back', subtitle: options.subtitle ?? 'Sign in to your account', providers: (options.providers ?? []).map((p) => ({ id: p, label: p })), reveal: false, error: options.error ?? '', loading: !!options.loading })
  const shake = () => {
    const card = root
    if (card && !matchMedia('(prefers-reduced-motion: reduce)').matches) animate(card, { translateX: [0, -10, 10, -6, 6, 0], duration: 450, ease: 'outQuad' })
  }
  const onSubmit = (e: Event) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as Record<string, string>
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? '') || (data.password ?? '').length < 6) {
      s.set({ error: 'Check your email and a password of at least 6 characters.' })
      shake()
      return
    }
    s.set({ error: '' })
    opts.onLogin?.({ email: data.email, password: data.password })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('submit', onSubmit)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? 'Welcome back' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? 'Sign in to your account' }),
    setProviders: (v: string[] | undefined) => s.set({ providers: (v ?? []).map((p) => ({ id: p, label: p })) }),
    setError(v: string | undefined) {
      s.set({ error: v ?? '' })
      if (v) shake()
    },
    setLoading: (v: boolean | undefined) => s.set({ loading: !!v }),
    toggleReveal() {
      s.set({ reveal: !s.getState().reveal })
    },
    link(link: 'forgot' | 'signup') {
      opts.onLink?.({ link })
    },
    provider(id: string) {
      opts.onProvider?.({ provider: id })
    },
    destroy() {
      root?.removeEventListener('submit', onSubmit)
    },
  }
}
