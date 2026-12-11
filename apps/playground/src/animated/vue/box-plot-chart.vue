<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import BoxPlotChart from '@registry/vue/box-plot-chart.vue'
import { responseTimes, shuffleGroups, millis } from '../items'

const data = ref(responseTimes)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span class="scene-range">Last hour</span></div>
    <div data-slot="stack">
      <BoxPlotChart :data="data" :label="'Milliseconds, 40 requests each'" :format="millis" />
      <div data-slot="controls"><button type="button" @click="data = shuffleGroups(data)">New data</button></div>
    </div>
  </div>
</template>
