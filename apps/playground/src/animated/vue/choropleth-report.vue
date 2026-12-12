<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ChoroplethReport from '@registry/vue/choropleth-report.vue'
import { useLog } from '../../components/vue/log'
import { worldAtlas, countryMetrics } from '../items'

const log = useLog()

</script>

<template>
  <ChoroplethReport :heading="'Where the sales come from'" :subheading="'Switch the metric: the map and the ranking follow.'" :geo="worldAtlas" :metrics="countryMetrics" @metric-change="(e) => log(`Metric: ${e.id}`)" />
</template>
