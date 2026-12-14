// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesSteps, type FeaturesStepsElement } from '@registry/web/features-steps'
import { howSteps } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesSteps()

  const el = document.createElement('us-features-steps') as FeaturesStepsElement
  const apply = () => {
    el.title = 'From install to shipped in three steps'
    el.subtitle = 'No config files, no build plugins.'
    el.items = howSteps
  }
  apply()


  root.append(el)
}
