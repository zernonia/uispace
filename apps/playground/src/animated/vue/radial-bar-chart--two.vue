<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import RadialBarChart from '@registry/vue/radial-bar-chart.vue'
import { goals, shuffleGoals } from '../items'

const data = ref(goals.slice(0, 2))
</script>

<template>
  <div class="demo-scene scene-chart scene-chart-narrow">
    <div class="scene-chart-head"><span><small>Quarterly goals</small><b>3 of 4</b></span><span class="scene-range">On track</span></div>
    <div data-slot="stack">
      <RadialBarChart :data="data" :label="'On track'" />
      <div data-slot="controls"><button type="button" @click="data = shuffleGoals(data)">New data</button></div>
    </div>
  </div>
</template>
