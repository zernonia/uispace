<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeatmapChart from '@registry/vue/heatmap-chart.vue'
import { activity } from '../items'


</script>

<template>
  <HeatmapChart :data="activity" :unit="'commits'" />
</template>
