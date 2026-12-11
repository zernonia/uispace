<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import BarChart from '@registry/vue/bar-chart.vue'
import { monthly, shuffle, visitors } from '../items'

const data = ref(visitors)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>New subscriptions</small><b>1,906</b></span><em class="scene-delta">↑ 21%</em><span class="scene-range">Last 6 months</span></div>
    <div data-slot="stack">
      <BarChart :data="data" />
      <div data-slot="controls"><button type="button" @click="data = shuffle(data)">New data</button></div>
    </div>
  </div>
</template>
