<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import RangeAreaChart from '@registry/vue/range-area-chart.vue'
import { temperatures, celsius, shuffleRanges, bandOnly } from '../items'

const data = ref(bandOnly)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span class="scene-range">Lows and highs</span></div>
    <div data-slot="stack">
      <RangeAreaChart :data="data" :label="'Average'" :format="celsius" />
      <div data-slot="controls"><button type="button" @click="data = shuffleRanges(data)">New data</button></div>
    </div>
  </div>
</template>
