<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DataTable from '@registry/vue/data-table.vue'
import { useLog } from '../../components/vue/log'
import { tableColumns, tableRows } from '../items'

const log = useLog()

</script>

<template>
  <DataTable :columns="tableColumns" :rows="tableRows.slice(0, 3)" @sort="(e) => log(e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted')" />
</template>
