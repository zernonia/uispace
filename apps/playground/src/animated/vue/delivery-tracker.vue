<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DeliveryTracker from '@registry/vue/delivery-tracker.vue'
import { useLog } from '../../components/vue/log'
import { courierRoute, deliveryStops, deliveryOrder } from '../items'

const log = useLog()

</script>

<template>
  <DeliveryTracker :heading="'Your order is on its way'" :subheading="'Press play to follow the courier.'" :route="courierRoute" :stops="deliveryStops" :order="deliveryOrder" @delivered="(e) => log(`Delivered ${e.id}`)" />
</template>
