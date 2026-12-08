<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ColumnChart from '@registry/vue/column-chart.vue'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

const data = ref(revenueRows)
const stacked = ref(false)
</script>

<template>
  <div data-slot="stack">
    <ColumnChart :series="revenueSeries" :data="data" :stacked="stacked" />
    <div data-slot="controls"><button type="button" @click="data = shuffleRows(data)">New data</button><button type="button" @click="stacked = !stacked">Stack or group</button></div>
  </div>
</template>
