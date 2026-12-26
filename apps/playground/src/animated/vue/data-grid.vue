<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DataGrid from '@registry/vue/data-grid.vue'
import { useLog } from '../../components/vue/log'
import { orderColumns, manyOrders } from '../items'

const log = useLog()

</script>

<template>
  <DataGrid :columns="orderColumns" :rows="manyOrders" :label="'Orders'" :height="430" @rows-change="(e) => log(`${e.changes.length} changed: ${e.changes[0].column} is now ${e.changes[0].to}`)" @sort="(e) => log(e.column ? `Sorted by ${e.column}, ${e.direction}` : 'Back to the first order')" />
</template>
