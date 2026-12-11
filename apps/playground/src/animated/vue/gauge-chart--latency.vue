<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import GaugeChart from '@registry/vue/gauge-chart.vue'
import { gaugeZones, nextScore, latencyZones } from '../items'

const value = ref(182)
</script>

<template>
  <div class="demo-scene scene-chart scene-chart-gauge">
    <div class="scene-chart-head"><span><small>API gateway</small><b>Latency</b></span><span class="scene-range">Updated 1m ago</span></div>
    <div data-slot="stack">
      <GaugeChart :value="value" :label="'Latency, ms'" :zones="latencyZones" :max="400" />
      <div data-slot="controls"><button type="button" @click="value = nextScore(value)">New value</button></div>
    </div>
  </div>
</template>
