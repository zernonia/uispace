<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CheckoutSummary from '@registry/vue/checkout-summary.vue'
import { useLog } from '../../components/vue/log'
import { checkoutLines, deliveries } from '../items'

const log = useLog()

</script>

<template>
  <CheckoutSummary :lines="checkoutLines" :deliveries="deliveries" @place="(e) => log(`Placed $${e.total} (${e.delivery})`)" />
</template>
