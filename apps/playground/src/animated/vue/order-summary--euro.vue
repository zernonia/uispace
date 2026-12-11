<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import OrderSummary from '@registry/vue/order-summary.vue'
import { useLog } from '../../components/vue/log'
import { cart } from '../items'

const log = useLog()

</script>

<template>
  <OrderSummary :lines="cart" :currency="'EUR'" :free-over="200" :shipping="9" @checkout="(e) => log(`Checkout: ${e.total}`)" />
</template>
