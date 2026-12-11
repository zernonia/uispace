<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import CandlestickChart from '@registry/vue/candlestick-chart.vue'
import { candles, usd, shuffleCandles } from '../items'

const data = ref(candles.slice(0, 10))
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>UVRS</small><b>$140.37</b></span><span class="scene-range">First ten sessions</span></div>
    <div data-slot="stack">
      <CandlestickChart :data="data" :format="usd" />
      <div data-slot="controls"><button type="button" @click="data = shuffleCandles()">New data</button></div>
    </div>
  </div>
</template>
