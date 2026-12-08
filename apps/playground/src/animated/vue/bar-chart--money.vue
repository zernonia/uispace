<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import BarChart from '@registry/vue/bar-chart.vue'
import { monthly, shuffle } from '../items'

const data = ref(monthly)
</script>

<template>
  <div data-slot="stack">
    <BarChart :data="data" :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }" />
    <div data-slot="controls"><button type="button" @click="data = shuffle(data)">New data</button></div>
  </div>
</template>
