<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardGoals from '@registry/vue/dashboard-goals.vue'
import { quarterGoals, gaugeZones } from '../items'


</script>

<template>
  <DashboardGoals :heading="'This quarter'" :subheading="'Four goals, one score.'" :goals="quarterGoals" :score="78" :zones="gaugeZones" />
</template>
