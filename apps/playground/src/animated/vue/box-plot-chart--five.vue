<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import BoxPlotChart from '@registry/vue/box-plot-chart.vue'
import { responseTimes, shuffleGroups, millis, scoreBoxes } from '../items'

const data = ref(scoreBoxes)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Review scores</small><b>Median 69</b></span><span class="scene-range">Spring cohort</span></div>
    <div data-slot="stack">
      <BoxPlotChart :data="data" :label="'Review scores out of 100'" />
      <div data-slot="controls"><button type="button" @click="data = shuffleGroups(data)">New data</button></div>
    </div>
  </div>
</template>
