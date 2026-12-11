<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ComposedChart from '@registry/vue/composed-chart.vue'
import { composedSeries, composedRows, shuffleRows, usdWhole, trendSeries, trendRows } from '../items'

const data = ref(trendRows)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Sign-ups against target</small><b>2,846</b></span><span class="scene-range">This week</span></div>
    <div data-slot="stack">
      <ComposedChart :series="trendSeries" :data="data" />
      <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button></div>
    </div>
  </div>
</template>
