<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WaterfallChart from '@registry/vue/waterfall-chart.vue'
import { profitBridge, shuffleSteps, usdWhole, cashBridge } from '../items'

const data = ref(cashBridge)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Cash flow</small><b>$133k</b></span><span class="scene-range">March, in thousands</span></div>
    <div data-slot="stack">
      <WaterfallChart :data="data" :format="usdWhole" />
      <div data-slot="controls"><button type="button" @click="data = shuffleSteps(data)">New data</button></div>
    </div>
  </div>
</template>
