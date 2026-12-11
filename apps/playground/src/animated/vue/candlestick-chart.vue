<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import CandlestickChart from '@registry/vue/candlestick-chart.vue'
import { candles, usd, shuffleCandles } from '../items'

const data = ref(candles)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>UVRS</small><b>$151.84</b></span><em class="scene-delta">↑ 6.9%</em><span class="scene-range">Daily, Nov</span></div>
    <div data-slot="stack">
      <CandlestickChart :data="data" :format="usd" />
      <div data-slot="controls"><button type="button" @click="data = shuffleCandles()">New data</button></div>
    </div>
  </div>
</template>
