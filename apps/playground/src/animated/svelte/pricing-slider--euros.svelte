<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PricingSlider from '@registry/svelte/pricing-slider.svelte'
  import { useLog } from '../../components/svelte/log'
  import { priceStops, sliderFeatures } from '../items'

  const log = useLog()

</script>

<PricingSlider title={'Pay for what you use'} subtitle={'Every feature on every plan. The price follows your traffic.'} unit={'monthly active users'} stops={priceStops} features={sliderFeatures} currency={'EUR'} onselect={(e) => log(`Chose ${e.value} for ${e.price}`)} />
