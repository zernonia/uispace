<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardOrders from '@registry/vue/dashboard-orders.vue'
import { useLog } from '../../components/vue/log'
import { orders } from '../items'

const log = useLog()

</script>

<template>
  <DashboardOrders :orders="orders" @refund="(e) => log(`Refunded #${e.id}`)" />
</template>
