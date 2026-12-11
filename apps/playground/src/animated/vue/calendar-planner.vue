<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CalendarPlanner from '@registry/vue/calendar-planner.vue'
import { useLog } from '../../components/vue/log'
import { plannerDays } from '../items'

const log = useLog()

</script>

<template>
  <CalendarPlanner :heading="'Your week'" :subheading="'Pick a day to see what is on.'" :days="plannerDays" :value="'2026-12-15'" @select="(e) => log(`Day: ${e.date}`)" />
</template>
