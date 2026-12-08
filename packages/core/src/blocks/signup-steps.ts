// Sign-up in steps: account, profile, plan. Each step checks its fields before moving on, the
// panels slide in the direction you are going, and the progress bar fills to match.
import { store } from '../store'

export interface SignupPlan { id: string; name: string; price: string; text: string }
export interface SignupDone { email: string; name: string; role: string; plan: string }
type Options = { title: string; roles: string[]; plans: SignupPlan[]; onComplete?: (e: SignupDone) => void }

const STEPS = ['Account', 'Profile', 'Plan']
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export function createSignupSteps(options: Options) {
  let opts = options
  let step = 0
  let root: HTMLElement | undefined
  const view = (extra: Record<string, unknown> = {}) => ({
    step,
    stepText: `Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`,
    steps: STEPS.map((label, i) => ({ id: `${i}`, label, n: `${i + 1}`, current: i === step, done: i < step })),
    fill: `${(step / (STEPS.length - 1)) * 100}%`,
    last: step === STEPS.length - 1,
    ...extra,
  })
  const s = store({ title: options.title ?? '', roles: (options.roles ?? []).map((r) => ({ id: r, label: r })), plans: options.plans ?? [], direction: 'next', error: '', done: false, name: '', ...view() })
  const field = (name: string) => root?.querySelector<HTMLInputElement>(`[name="${name}"]:not([type=radio]), [name="${name}"]:checked`)
  const check = () => {
    if (step === 0) {
      const email = field('email')?.value.trim() ?? ''
      if (!valid(email)) return ['email', 'Enter a valid email address.']
      if ((field('password')?.value ?? '').length < 8) return ['password', 'Use at least 8 characters for the password.']
    }
    if (step === 1) {
      if (!(field('name')?.value.trim())) return ['name', 'Tell us your name.']
      if (!field('role')) return ['role', 'Choose what you do.']
    }
    if (step === 2 && !field('plan')) return ['plan', 'Choose a plan.']
    return null
  }
  const onSubmit = (e: Event) => {
    if ((e.target as HTMLElement).dataset?.slot !== 'signup-steps-form') return
    e.preventDefault()
    const bad = check()
    if (bad) {
      s.set({ error: bad[1] })
      root?.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus()
      return
    }
    if (step < STEPS.length - 1) {
      step++
      s.set({ direction: 'next', error: '', ...view() })
      requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-slot="signup-steps-panel"][data-current] :is(input, button)`)?.focus())
      return
    }
    const done = { email: field('email')!.value.trim(), name: field('name')!.value.trim(), role: field('role')!.value, plan: field('plan')!.value }
    s.set({ done: true, error: '', name: done.name.split(/\s+/)[0] })
    opts.onComplete?.(done)
  }
  const onInput = () => s.getState().error && s.set({ error: '' })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('submit', onSubmit)
      el?.addEventListener('input', onInput)
      el?.addEventListener('change', onInput)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setRoles: (v: string[]) => s.set({ roles: (v ?? []).map((r) => ({ id: r, label: r })) }),
    setPlans: (v: SignupPlan[]) => s.set({ plans: v ?? [] }),
    back() {
      if (step === 0) return
      step--
      s.set({ direction: 'prev', error: '', ...view() })
    },
    destroy() {
      root?.removeEventListener('submit', onSubmit)
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('change', onInput)
    },
  }
}
