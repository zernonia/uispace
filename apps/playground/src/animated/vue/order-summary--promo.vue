<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import OrderSummary from '@registry/vue/order-summary.vue'
import { useLog } from '../../components/vue/log'
import { cart } from '../items'

const log = useLog()

</script>

<template>
  <OrderSummary :lines="cart" :codes="{ SPRING: 0.1 }" @checkout="(e) => log(`Checkout: ${e.total}`)" />
</template>
