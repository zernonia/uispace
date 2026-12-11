/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesLimelight } from '@registry/react/features-limelight'
import { useLog } from '../../components/react/log'
import { limelightFeatures } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FeaturesLimelight heading={'Everything in one place'} subheading={'Pick a part of the app.'} features={limelightFeatures} onChange={(e) => log(`Feature ${e.id}`)} />
  )
}
