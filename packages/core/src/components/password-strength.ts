// A new-password field that scores the password as it is typed: a four-part meter fills and
// changes colour, and each rule ticks off as it is met.
import { define } from '../define'

type Options = { label?: string; minLength?: number; onScore?: (e: { score: number; strong: boolean; value: string }) => void }
const WORDS = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']
/** The rules, and which of them a password meets: what the meter shows and what the event says. */
const rulesFor = (v: string, min: number) => [
  { id: 'len', text: `At least ${min} characters`, met: v.length >= min },
  { id: 'case', text: 'Upper and lower case', met: /[a-z]/.test(v) && /[A-Z]/.test(v) },
  { id: 'num', text: 'A number', met: /\d/.test(v) },
  { id: 'sym', text: 'A symbol', met: /[^A-Za-z0-9]/.test(v) },
]
const scoreOf = (v: string, min: number) => (v ? rulesFor(v, min).filter((r) => r.met).length : 0)

export function createPasswordStrength(options: Options) {
  return define(options, {
    props: ['label', 'minLength'],
    defaults: { label: 'Password', minLength: 12 },
    local: { value: '', shown: false },
    view: (p, l) => {
      const v = l.value, min = p.minLength ?? 12
      const rules = rulesFor(v, min), score = scoreOf(v, min)
      return {
        label: p.label ?? 'Password', type: l.shown ? 'text' : 'password', shown: l.shown, toggle: l.shown ? 'Hide password' : 'Show password',
        score, word: v ? WORDS[score] : 'Type a password',
        segments: [1, 2, 3, 4].map((n) => ({ id: `s${n}`, on: score >= n })),
        rules: rules.map((r, i) => ({ ...r, i })),
      }
    },
    actions: ({ props, local, update, emit }) => ({
      type(value: string) {
        update({ value })
        const score = scoreOf(value, props().minLength ?? 12)
        emit('score', { score, strong: score === 4, value })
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
