<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import TreemapChart from '@registry/vue/treemap-chart.vue'
import { bundleTree, shuffleTree, kilobytes, spendTree, usdCompact } from '../items'

const data = ref(spendTree)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span class="scene-range">Click a tile to open it</span></div>
    <div data-slot="stack">
      <TreemapChart :data="data" :label="'Spend'" :format="usdCompact" />
      <div data-slot="controls"><button type="button" @click="data = shuffleTree(data)">New data</button></div>
    </div>
  </div>
</template>
