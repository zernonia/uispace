<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PricingToggle from '@registry/vue/pricing-toggle.vue'
import { useLog } from '../../components/vue/log'
import { plans } from '../items'

const log = useLog()

</script>

<template>
  <PricingToggle :title="'Simple pricing'" :subtitle="'Start free. Upgrade when your team grows.'" :plans="plans" :yearly="true" :currency="'EUR'" @select="(e) => log(`Chose ${e.plan}, ${e.yearly ? 'yearly' : 'monthly'}`)" />
</template>
