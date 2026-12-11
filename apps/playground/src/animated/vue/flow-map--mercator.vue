<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import FlowMap from '@registry/vue/flow-map.vue'
import { worldAtlas, airports, flights, flightsLater, wholeNumber } from '../items'

const flows = ref(flights)
</script>

<template>
  <div class="demo-scene scene-map">
    <div class="scene-chart-head"><span><small>Weekly seats, thousands</small><b>Busiest routes</b></span><span class="scene-range">Point at a city</span></div>
    <div data-slot="stack">
      <FlowMap :geo="worldAtlas" :points="airports" :flows="flows" :label="'Seats a week (k)'" :format="wholeNumber" :projection="'mercator'" />
      <div data-slot="controls"><button type="button" @click="flows = flows[0].value === flights[0].value ? flightsLater : flights">New data</button></div>
    </div>
  </div>
</template>
