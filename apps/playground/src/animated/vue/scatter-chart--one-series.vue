<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ScatterChart from '@registry/vue/scatter-chart.vue'
import { dealSeries, dealPoints, jiggle } from '../items'

const points = ref(dealPoints)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em class="scene-delta">↑ 9.2%</em><span class="scene-range">Pipeline, Q3</span></div>
    <div data-slot="stack">
      <ScatterChart :series="dealSeries.slice(0, 1)" :points="points" :x-label="'Days to close'" :y-label="'Deal size ($k)'" />
      <div data-slot="controls"><button type="button" @click="points = jiggle(points)">New data</button></div>
    </div>
  </div>
</template>
