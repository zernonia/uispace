<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ColumnChart from '@registry/vue/column-chart.vue'
import { revenueSeries, revenueRows, shuffleRows, trafficSeries, trafficRows } from '../items'

const data = ref(trafficRows)
const stacked = ref(false)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><span class="scene-range">Jan – Dec</span></div>
    <div data-slot="stack">
      <ColumnChart :series="trafficSeries" :data="data" :stacked="stacked" />
      <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button><button type="button" @click="stacked = !stacked">Stack or group</button></div>
    </div>
  </div>
</template>
