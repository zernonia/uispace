// A new-password field that scores the password as it is typed: a four-part meter fills and
// changes colour, and each rule ticks off as it is met.
import { define } from '../define'

type Options = { label?: string; minLength?: number; onChange?: (e: { score: number; strong: boolean }) => void }
const WORDS = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']

export function createPasswordStrength(options: Options) {
  return define(options, {
    props: ['label', 'minLength'],
    defaults: { label: 'Password', minLength: 12 },
    local: { value: '', shown: false },
    view: (p, l) => {
      const v = l.value, min = p.minLength ?? 12
      const rules = [
        { id: 'len', text: `At least ${min} characters`, met: v.length >= min },
        { id: 'case', text: 'Upper and lower case', met: /[a-z]/.test(v) && /[A-Z]/.test(v) },
        { id: 'num', text: 'A number', met: /\d/.test(v) },
        { id: 'sym', text: 'A symbol', met: /[^A-Za-z0-9]/.test(v) },
      ]
      const score = v ? rules.filter((r) => r.met).length : 0
      return {
        label: p.label ?? 'Password', type: l.shown ? 'text' : 'password', shown: l.shown, toggle: l.shown ? 'Hide password' : 'Show password',
        score, word: v ? WORDS[score] : 'Type a password',
        segments: [1, 2, 3, 4].map((n) => ({ id: `s${n}`, on: score >= n })),
        rules: rules.map((r, i) => ({ ...r, i })),
      }
    },
    actions: ({ local, update, emit }) => ({
      type(value: string) {
        update({ value })
        const score = value ? [value.length >= 12, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length : 0
        emit('change', { score, strong: score === 4 })
      },
      reveal() {
        update({ shown: !local().shown })
      },
    }),
    mount(el, _ctx, actions) {
      const input = el?.querySelector<HTMLInputElement>('[data-slot=password-strength-input]')
      const on = () => actions.type(input!.value)
      input?.addEventListener('input', on)
      return () => input?.removeEventListener('input', on)
    },
  })
}
