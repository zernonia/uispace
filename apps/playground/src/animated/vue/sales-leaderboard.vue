<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SalesLeaderboard from '@registry/vue/sales-leaderboard.vue'
import { useLog } from '../../components/vue/log'
import { salesReps, salesPeriods } from '../items'

const log = useLog()

</script>

<template>
  <SalesLeaderboard :heading="'Leaderboard'" :subheading="'Who closed the most.'" :reps="salesReps" :periods="salesPeriods" @period-change="(e) => log(`Period ${e.id}`)" />
</template>
