<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardOverview from '@registry/vue/dashboard-overview.vue'
import { useLog } from '../../components/vue/log'
import { overviewRanges } from '../items'

const log = useLog()

</script>

<template>
  <DashboardOverview :heading="'Your numbers at a glance'" :subheading="'Switch the range: every card and chart follows.'" :ranges="overviewRanges" @range-change="(e) => log(`Range: ${e.range}`)" />
</template>
