<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PricingCompare from '@registry/vue/pricing-compare.vue'
import { comparePlans, compareRows } from '../items'


</script>

<template>
  <PricingCompare :title="'Compare plans'" :plans="comparePlans" :rows="compareRows" />
</template>
