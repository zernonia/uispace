// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesLimelight, type FeaturesLimelightElement } from '@registry/web/features-limelight'
import { log } from '../../components/web/log'
import { limelightFeatures } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesLimelight()

  const el = document.createElement('us-features-limelight') as FeaturesLimelightElement
  const apply = () => {
    el.heading = 'Everything in one place'
    el.subheading = 'Pick a part of the app.'
    el.features = limelightFeatures
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Feature ${e.id}`)
  })
  root.append(el)
}
