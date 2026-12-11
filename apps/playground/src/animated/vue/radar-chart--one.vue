<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import RadarChart from '@registry/vue/radar-chart.vue'
import { skillSeries, skillRows, shuffleRows } from '../items'

const data = ref(skillRows)
</script>

<template>
  <div class="demo-scene scene-chart scene-chart-narrow">
    <div class="scene-chart-head"><span><small>Team skills</small><b>82 / 100</b></span><em class="scene-delta">↑ 5</em><span class="scene-range">vs industry</span></div>
    <div data-slot="stack">
      <RadarChart :series="skillSeries.slice(0, 1)" :data="data" :max="100" />
      <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button></div>
    </div>
  </div>
</template>
