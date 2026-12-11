<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MiniCalendar from '@registry/vue/mini-calendar.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <MiniCalendar :value="'2026-12-24'" @value-change="(e) => log(`Picked ${e.value}`)" />
</template>
