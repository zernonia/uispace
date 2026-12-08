<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import RadarChart from '@registry/vue/radar-chart.vue'
import { skillSeries, skillRows, shuffleRows } from '../items'

const data = ref(skillRows)
</script>

<template>
  <div data-slot="stack">
    <RadarChart :series="skillSeries" :data="data" :max="100" />
    <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button></div>
  </div>
</template>
