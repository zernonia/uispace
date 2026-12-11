<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PyramidChart from '@registry/vue/pyramid-chart.vue'
import { populationRows, shufflePairs, surveyRows } from '../items'

const data = ref(surveyRows)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>How do you rate us?</small><b>277 agree</b></span><span class="scene-range">Survey, 388 answers</span></div>
    <div data-slot="stack">
      <PyramidChart :data="data" :left="'Disagree'" :right="'Agree'" />
      <div data-slot="controls"><button type="button" @click="data = shufflePairs(data)">New data</button></div>
    </div>
  </div>
</template>
