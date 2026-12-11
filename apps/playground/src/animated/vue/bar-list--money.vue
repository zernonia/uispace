<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BarList from '@registry/vue/bar-list.vue'
import { topPages, plansRevenue, money } from '../items'


</script>

<template>
  <div class="demo-scene scene-chart scene-chart-narrow">
    <div class="scene-chart-head"><span><small>Top pages</small><b>45,890</b></span><em class="scene-delta">↑ 6.3%</em><span class="scene-range">Last 30 days</span></div>
    <BarList :data="plansRevenue" :value-label="'revenue'" :format="money" />
  </div>
</template>
