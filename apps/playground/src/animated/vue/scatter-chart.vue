<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ScatterChart from '@registry/vue/scatter-chart.vue'
import { dealSeries, dealPoints, jiggle } from '../items'

const points = ref(dealPoints)
</script>

<template>
  <div data-slot="stack">
    <ScatterChart :series="dealSeries" :points="points" :x-label="'Days to close'" :y-label="'Deal size ($k)'" />
    <div data-slot="controls"><button type="button" @click="points = jiggle(points)">New data</button></div>
  </div>
</template>
