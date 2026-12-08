<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardTraffic from '@registry/vue/dashboard-traffic.vue'
import { deviceSeries, weekDays, trafficLists } from '../items'


</script>

<template>
  <DashboardTraffic :heading="'Visitors'" :subtitle="'last 7 days'" :series="deviceSeries" :days="weekDays" :lists="trafficLists" />
</template>
