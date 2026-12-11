<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import OrdersTable from '@registry/vue/orders-table.vue'
import { orderRows } from '../items'


</script>

<template>
  <OrdersTable :heading="'Orders'" :subheading="'Search, filter, sort.'" :orders="orderRows" />
</template>
