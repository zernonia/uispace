<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardRevenue from '@registry/vue/dashboard-revenue.vue'
import { useLog } from '../../components/vue/log'
import { revenueStreams, revenueRanges } from '../items'

const log = useLog()

</script>

<template>
  <DashboardRevenue :heading="'Revenue'" :series="revenueStreams" :ranges="revenueRanges" @range-change="(e) => log(`Showing ${e.id}`)" />
</template>
