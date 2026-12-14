// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOnboardingChecklist, type OnboardingChecklistElement } from '@registry/web/onboarding-checklist'
import { log } from '../../components/web/log'
import { onboarding, onboardingNearly } from '../items'

export function mount(root: HTMLElement) {
  defineOnboardingChecklist()

  const el = document.createElement('us-onboarding-checklist') as OnboardingChecklistElement
  const apply = () => {
    el.tasks = onboardingNearly
    el.heading = 'Set up your workspace'
  }
  apply()

  el.addEventListener('complete', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Completed ${e.id}`)
  })
  root.append(el)
}
