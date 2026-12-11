<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ComposedChart from '@registry/vue/composed-chart.vue'
import { composedSeries, composedRows, shuffleRows, usdWhole } from '../items'

const data = ref(composedRows)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Revenue, costs and profit</small><b>$212k</b></span><em class="scene-delta">↑ 14.2%</em><span class="scene-range">Jan – Aug</span></div>
    <div data-slot="stack">
      <ComposedChart :series="composedSeries" :data="data" :format="usdWhole" :curve="'linear'" />
      <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button></div>
    </div>
  </div>
</template>
