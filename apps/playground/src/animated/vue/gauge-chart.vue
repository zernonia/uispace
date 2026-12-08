<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import GaugeChart from '@registry/vue/gauge-chart.vue'
import { gaugeZones, nextScore } from '../items'

const value = ref(72)
</script>

<template>
  <div class="demo-scene scene-chart scene-chart-gauge">
    <div class="scene-chart-head"><span><small>Hollow Oak Coffee</small><b>Account health</b></span><span class="scene-range">Updated 5m ago</span></div>
    <div data-slot="stack">
      <GaugeChart :value="value" :label="'Health score'" :zones="gaugeZones" />
      <div data-slot="controls"><button type="button" @click="value = nextScore(value)">New value</button></div>
    </div>
  </div>
</template>
