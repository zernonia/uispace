<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import LineChart from '@registry/vue/line-chart.vue'
import { visitors, shuffle, money, monthly } from '../items'

const data = ref(monthly)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Monthly revenue</small><b>$1,692</b></span><span class="scene-range">Jan – Jul</span></div>
    <div data-slot="stack">
      <LineChart :data="data" :format="money" />
      <div data-slot="controls"><button type="button" @click="data = shuffle(data)">New data</button></div>
    </div>
  </div>
</template>
