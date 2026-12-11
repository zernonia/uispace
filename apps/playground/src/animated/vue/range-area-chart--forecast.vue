<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import RangeAreaChart from '@registry/vue/range-area-chart.vue'
import { temperatures, celsius, shuffleRanges, salesForecast } from '../items'

const data = ref(salesForecast)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Sales forecast</small><b>$2.1k</b></span><span class="scene-range">Next ten weeks</span></div>
    <div data-slot="stack">
      <RangeAreaChart :data="data" :label="'Forecast'" />
      <div data-slot="controls"><button type="button" @click="data = shuffleRanges(data)">New data</button></div>
    </div>
  </div>
</template>
