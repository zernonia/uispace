/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesList } from '@registry/react/features-list'
import { useLog } from '../../components/react/log'
import { listFeatures } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FeaturesList heading={'Everything a component needs, nothing it doesn’t'} subheading={'Behaviour lives in one core; each framework gets a thin adapter that only mounts and updates.'} eyebrow={'Under the hood'} items={listFeatures} button={'Read the architecture'} onAction={(e) => log('Architecture')} />
  )
}
