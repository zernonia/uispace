<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import AreaChart from '@registry/vue/area-chart.vue'
import { trafficSeries, trafficRows, shuffleRows } from '../items'

const data = ref(trafficRows)
</script>

<template>
  <div data-slot="stack">
    <AreaChart :series="trafficSeries" :data="data" :stacked="true" :curve="'linear'" />
    <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button></div>
  </div>
</template>
