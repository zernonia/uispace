<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DonutChart from '@registry/vue/donut-chart.vue'
import { traffic, browsers } from '../items'


</script>

<template>
  <div class="demo-scene scene-chart scene-chart-narrow">
    <div class="scene-chart-head"><span><small>Browsers</small><b>11,820</b></span><span class="scene-range">This week</span></div>
    <DonutChart :data="browsers" :label="'Visitors'" />
  </div>
</template>
