<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BudgetPlanner from '@registry/vue/budget-planner.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <BudgetPlanner :heading="'Plan your month'" :subheading="'Slide the splits; the money follows.'" :income="5400" @change="(e) => log(`Needs ${e.needs}, wants ${e.wants}, savings ${e.savings}`)" />
</template>
