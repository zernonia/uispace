/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PricingSlider } from '@registry/react/pricing-slider'
import { useLog } from '../../components/react/log'
import { priceStops, sliderFeatures } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PricingSlider title={'Pay for what you use'} subtitle={'Every feature on every plan. The price follows your traffic.'} unit={'monthly active users'} stops={priceStops} features={sliderFeatures} currency={'EUR'} onSelect={(e) => log(`Chose ${e.value} for ${e.price}`)} />
  )
}
