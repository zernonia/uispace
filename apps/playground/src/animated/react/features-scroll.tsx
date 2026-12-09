/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesScroll } from '@registry/react/features-scroll'
import { scrollFeatures } from '../items'

export function Example() {
  return (
    <FeaturesScroll heading={'From sketch to shipped in one afternoon'} subheading={'Scroll through how a component goes from an idea to six frameworks.'} items={scrollFeatures} />
  )
}
