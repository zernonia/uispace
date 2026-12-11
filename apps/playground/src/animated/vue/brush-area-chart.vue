<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BrushAreaChart from '@registry/vue/brush-area-chart.vue'
import { sunspotSeries, sunspots, sunspotRange, wholeNumber } from '../items'


</script>

<template>
  <div class="demo-scene scene-chart scene-chart-wide">
    <div class="scene-chart-head"><span><small>Solar cycle 25 forecast</small><b>Sunspot number</b></span><span class="scene-range">Drag the window below</span></div>
    <BrushAreaChart :series="sunspotSeries" :data="sunspots" :range="sunspotRange" :format="wholeNumber" />
  </div>
</template>
