<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import BarChart from '@registry/vue/bar-chart.vue'
import { monthly, shuffle, visitors } from '../items'

const data = ref(visitors)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Daily visitors</small><b>13,870</b></span><span class="scene-range">This week</span></div>
    <div data-slot="stack">
      <BarChart :data="data" />
      <div data-slot="controls"><button type="button" @click="data = shuffle(data)">New data</button></div>
    </div>
  </div>
</template>
