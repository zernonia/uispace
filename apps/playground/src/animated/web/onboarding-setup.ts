// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOnboardingSetup, type OnboardingSetupElement } from '@registry/web/onboarding-setup'
import { log } from '../../components/web/log'
import { onboarding } from '../items'

export function mount(root: HTMLElement) {
  defineOnboardingSetup()

  const el = document.createElement('us-onboarding-setup') as OnboardingSetupElement
  const apply = () => {
    el.heading = 'Welcome aboard'
    el.subheading = 'A few steps and you are set.'
    el.tasks = onboarding
  }
  apply()

  el.addEventListener('complete', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.done} of ${e.total}`)
  })
  root.append(el)
}
