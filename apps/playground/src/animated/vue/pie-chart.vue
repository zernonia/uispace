<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PieChart from '@registry/vue/pie-chart.vue'
import { browsers, shuffle } from '../items'

const data = ref(browsers)
</script>

<template>
  <div data-slot="stack">
    <PieChart :data="data" />
    <div data-slot="controls"><button type="button" @click="data = shuffle(data)">New data</button></div>
  </div>
</template>
