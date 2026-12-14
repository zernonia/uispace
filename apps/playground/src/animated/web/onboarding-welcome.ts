// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOnboardingWelcome, type OnboardingWelcomeElement } from '@registry/web/onboarding-welcome'
import { log } from '../../components/web/log'
import { onboardRoles, onboardInterests } from '../items'

export function mount(root: HTMLElement) {
  defineOnboardingWelcome()

  const el = document.createElement('us-onboarding-welcome') as OnboardingWelcomeElement
  const apply = () => {
    el.product = 'uispace'
    el.roles = onboardRoles
    el.interests = onboardInterests
  }
  apply()

  el.addEventListener('finish', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.role}: ${e.interests.join(", ")}`)
  })
  root.append(el)
}
