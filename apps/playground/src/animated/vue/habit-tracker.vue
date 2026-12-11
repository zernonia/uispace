<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HabitTracker from '@registry/vue/habit-tracker.vue'
import { useLog } from '../../components/vue/log'
import { habits } from '../items'

const log = useLog()

</script>

<template>
  <HabitTracker :heading="'This week'" :subheading="'Small things, every day.'" :habits="habits" @toggle="(e) => log(`${e.id} day ${e.day}: ${e.done}`)" />
</template>
