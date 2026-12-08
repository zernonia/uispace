<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PricingSlider from '@registry/vue/pricing-slider.vue'
import { useLog } from '../../components/vue/log'
import { priceStops, sliderFeatures } from '../items'

const log = useLog()

</script>

<template>
  <PricingSlider :title="'Pay for what you use'" :subtitle="'Every feature on every plan. The price follows your traffic.'" :unit="'monthly active users'" :stops="priceStops" :features="sliderFeatures" :currency="'EUR'" @select="(e) => log(`Chose ${e.value} for ${e.price}`)" />
</template>
