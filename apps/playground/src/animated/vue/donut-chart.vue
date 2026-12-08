<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DonutChart from '@registry/vue/donut-chart.vue'
import { traffic } from '../items'


</script>

<template>
  <DonutChart :data="traffic" :label="'Visits'" />
</template>
