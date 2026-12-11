// Ticket checkout: the card fills in as you type (and turns over for the security code); paying
// swaps it for your ticket.
import { define } from '../define'

type Options = { heading?: string; subheading?: string; event: string; date: string; venue: string; price: number; currency?: string; seat?: string; onPay?: (e: { name: string; total: number }) => void }

const digits = (s: string) => s.replace(/\D/g, '')

export function createTicketCheckout(options: Options) {
  type Local = { name: string; number: string; expiry: string; cvc: string; flipped: boolean; paid: boolean; error: string }
  return define(options, {
    props: ['heading', 'subheading', 'event', 'date', 'venue', 'price', 'currency', 'seat'],
    defaults: { currency: 'USD', seat: 'GA' },
    local: { name: '', number: '', expiry: '', cvc: '', flipped: false, paid: false, error: '' } as Local,
    reveal: 0.15,
    view: (p, l) => {
      const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD' }).format(p.price ?? 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        event: p.event ?? '', date: p.date ?? '', venue: p.venue ?? '', seat: p.seat ?? '',
        name: l.name, number: l.number, expiry: l.expiry, cvc: l.cvc, flipped: l.flipped,
        paid: l.paid, error: l.error,
        holder: l.name || 'Guest',
        code: `UV-${(digits(l.number).slice(-4) || '0000')}-${(p.event ?? '').slice(0, 3).toUpperCase()}`,
        payLabel: `Pay ${money}`,
        money,
      }
    },
    actions: (ctx) => ({
      field(name: string, value: string) {
        const v = name === 'number' ? digits(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ') : name === 'expiry' ? digits(value).slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2') : name === 'cvc' ? digits(value).slice(0, 4) : value
        ctx.update({ [name]: v, error: '' } as Partial<Local>)
        return v
      },
      flip(flipped: boolean) { if (flipped !== ctx.local().flipped) ctx.update({ flipped }) },
      pay() {
        const l = ctx.local()
        if (!l.name.trim()) return ctx.update({ error: 'Add the name on the card.' })
        if (digits(l.number).length < 15) return ctx.update({ error: 'That card number looks short.' })
        if (digits(l.expiry).length < 4) return ctx.update({ error: 'Add the expiry date.' })
        ctx.update({ paid: true, flipped: false })
        ctx.emit('pay', { name: l.name, total: ctx.props().price })
      },
    }),
    mount(el, ctx, actions) {
      const form = el?.querySelector('form')
      if (!form) return
      const onInput = (e: Event) => {
        const t = e.target as HTMLInputElement
        if (!t.name) return
        const v = actions.field(t.name, t.value)
        if (t.value !== v) t.value = v
      }
      const onFocus = (e: Event) => actions.flip((e.target as HTMLInputElement).name === 'cvc')
      const onBlur = () => actions.flip(false)
      const onSubmit = (e: Event) => { e.preventDefault(); actions.pay() }
      form.addEventListener('input', onInput)
      form.addEventListener('focusin', onFocus)
      form.addEventListener('focusout', onBlur)
      form.addEventListener('submit', onSubmit)
      return () => {
        form.removeEventListener('input', onInput)
        form.removeEventListener('focusin', onFocus)
        form.removeEventListener('focusout', onBlur)
        form.removeEventListener('submit', onSubmit)
      }
    },
  })
}
