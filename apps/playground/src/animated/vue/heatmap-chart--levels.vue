<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeatmapChart from '@registry/vue/heatmap-chart.vue'
import { activity } from '../items'


</script>

<template>
  <div class="demo-scene scene-chart scene-chart-wide">
    <div class="scene-chart-head"><span><small>Contributions</small><b>845</b></span><em class="scene-delta">↑ 31%</em><span class="scene-range">Last 6 months</span></div>
    <HeatmapChart :data="activity" :unit="'commits'" :levels="3" />
  </div>
</template>
