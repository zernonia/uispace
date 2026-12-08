// Call to action with an email field: it checks the address as you submit, shakes when it is
// wrong, and turns into a thank-you with a drawn check when it is right.
import { animate } from 'animejs'
import { store } from '../store'

type Options = { title: string; subtitle?: string; placeholder?: string; button?: string; onSubscribe?: (e: { email: string }) => void }
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

export function createCtaEmail(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', placeholder: options.placeholder ?? 'you@company.com', button: options.button ?? 'Get early access', error: '', done: false, email: '' })
  const onSubmit = (e: Event) => {
    e.preventDefault()
    const input = root?.querySelector<HTMLInputElement>('[data-slot="cta-email-input"]')
    const email = input?.value ?? ''
    if (!valid(email)) {
      s.set({ error: email ? 'That doesn’t look like an email address.' : 'Enter your email address.' })
      const form = root?.querySelector<HTMLElement>('[data-slot="cta-email-form"]')
      if (form && !matchMedia('(prefers-reduced-motion: reduce)').matches) animate(form, { translateX: [0, -8, 8, -5, 5, 0], duration: 420, ease: 'outQuad' })
      input?.focus()
      return
    }
    s.set({ error: '', done: true, email: email.trim() })
    opts.onSubscribe?.({ email: email.trim() })
  }
  const onInput = () => s.getState().error && s.set({ error: '' })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('submit', onSubmit)
      el?.addEventListener('input', onInput)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPlaceholder: (v: string | undefined) => s.set({ placeholder: v ?? 'you@company.com' }),
    setButton: (v: string | undefined) => s.set({ button: v ?? 'Get early access' }),
    reset() {
      s.set({ done: false, email: '', error: '' })
    },
    destroy() {
      root?.removeEventListener('submit', onSubmit)
      root?.removeEventListener('input', onInput)
    },
  }
}
