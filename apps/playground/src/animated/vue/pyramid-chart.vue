<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PyramidChart from '@registry/vue/pyramid-chart.vue'
import { populationRows, shufflePairs } from '../items'

const data = ref(populationRows)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Population by age</small><b>8.9k</b></span><span class="scene-range">Census 2026</span></div>
    <div data-slot="stack">
      <PyramidChart :data="data" :left="'Men'" :right="'Women'" />
      <div data-slot="controls"><button type="button" @click="data = shufflePairs(data)">New data</button></div>
    </div>
  </div>
</template>
