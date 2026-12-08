<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import LineChart from '@registry/vue/line-chart.vue'
import { visitors, shuffle } from '../items'

const data = ref(visitors)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Daily visitors</small><b>3,214</b></span><em class="scene-delta">↑ 4.6%</em><span class="scene-range">This week</span></div>
    <div data-slot="stack">
      <LineChart :data="data" :format="{ notation: 'compact' }" />
      <div data-slot="controls"><button type="button" @click="data = shuffle(data)">New data</button></div>
    </div>
  </div>
</template>
