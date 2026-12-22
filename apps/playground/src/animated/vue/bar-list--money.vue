<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BarList from '@registry/vue/bar-list.vue'
import { topPages, plansRevenue, money } from '../items'


</script>

<template>
  <div class="demo-scene scene-chart scene-chart-narrow">
    <div class="scene-chart-head"><span><small>Revenue by plan</small><b>$43,300</b></span><span class="scene-range">This month</span></div>
    <BarList :data="plansRevenue" :value-label="'revenue'" :format="money" />
  </div>
</template>
