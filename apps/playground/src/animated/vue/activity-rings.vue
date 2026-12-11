<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ActivityRings from '@registry/vue/activity-rings.vue'
import { useLog } from '../../components/vue/log'
import { ringDays } from '../items'

const log = useLog()

</script>

<template>
  <ActivityRings :heading="'Close your rings'" :subheading="'Move, exercise, stand.'" :days="ringDays" @day-change="(e) => log(`Day ${e.id}`)" />
</template>
