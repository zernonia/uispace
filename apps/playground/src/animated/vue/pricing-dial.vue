<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PricingDial from '@registry/vue/pricing-dial.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <PricingDial :heading="'Pay for the seats you use'" :subheading="'Turn the dial.'" :per-seat="12" @change="(e) => log(`${e.seats} seats, ${e.total}`)" />
</template>
