<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import StatsCounters from '@registry/vue/stats-counters.vue'
import { statList } from '../items'


</script>

<template>
  <StatsCounters :heading="'Numbers that matter'" :subtitle="'What teams see in their first quarter.'" :items="statList" />
</template>
