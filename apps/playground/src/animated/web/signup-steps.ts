// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSignupSteps, type SignupStepsElement } from '@registry/web/signup-steps'
import { log } from '../../components/web/log'
import { signupRoles, signupPlans } from '../items'

export function mount(root: HTMLElement) {
  defineSignupSteps()

  const el = document.createElement('us-signup-steps') as SignupStepsElement
  const apply = () => {
    el.title = 'Create your account'
    el.roles = signupRoles
    el.plans = signupPlans
  }
  apply()

  el.addEventListener('complete', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Welcome ${e.name}, ${e.role}, ${e.plan}`)
  })
  root.append(el)
}
