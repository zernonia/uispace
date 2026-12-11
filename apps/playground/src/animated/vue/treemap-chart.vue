<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import TreemapChart from '@registry/vue/treemap-chart.vue'
import { bundleTree, shuffleTree, kilobytes } from '../items'

const data = ref(bundleTree)
</script>

<template>
  <div class="demo-scene scene-chart">
    <div class="scene-chart-head"><span><small>Bundle size</small><b>1.29 MB</b></span><span class="scene-range">Click a tile to open it</span></div>
    <div data-slot="stack">
      <TreemapChart :data="data" :label="'Bundle'" :format="kilobytes" />
      <div data-slot="controls"><button type="button" @click="data = shuffleTree(data)">New data</button></div>
    </div>
  </div>
</template>
