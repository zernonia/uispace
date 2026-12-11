<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WaterfallChart from '@registry/vue/waterfall-chart.vue'
import { profitBridge, shuffleSteps, usdWhole } from '../items'

const data = ref(profitBridge)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>From revenue to profit</small><b>$92k</b></span><span class="scene-range">Q3, in thousands</span></div>
    <div data-slot="stack">
      <WaterfallChart :data="data" :format="usdWhole" />
      <div data-slot="controls"><button type="button" @click="data = shuffleSteps(data)">New data</button></div>
    </div>
  </div>
</template>
