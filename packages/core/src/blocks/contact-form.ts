// Contact: details on one side, a form on the other that checks each field as you submit and
// thanks you when it is sent.
import { store } from '../store'

export interface ContactDetail { id: string; label: string; value: string }
type Options = { title: string; subtitle?: string; details?: ContactDetail[]; onSend?: (e: { name: string; email: string; message: string }) => void }

export function createContactForm(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', details: options.details ?? [], errors: { name: '', email: '', message: '' }, sent: false, sending: false })
  const onSubmit = (e: Event) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const errors = {
      name: data.name?.trim() ? '' : 'Tell us your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? '') ? '' : 'Enter a valid email.',
      message: (data.message ?? '').trim().length >= 10 ? '' : 'A few more words, please.',
    }
    s.set({ errors })
    const first = (['name', 'email', 'message'] as const).find((k) => errors[k])
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    s.set({ sending: true })
    setTimeout(() => {
      s.set({ sending: false, sent: true })
      opts.onSend?.({ name: data.name.trim(), email: data.email.trim(), message: data.message.trim() })
    }, 700)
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
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setDetails: (v: ContactDetail[] | undefined) => s.set({ details: v ?? [] }),
    reset() {
      s.set({ sent: false, errors: { name: '', email: '', message: '' } })
    },
    destroy() {
      root?.removeEventListener('submit', onSubmit)
    },
  }
}
