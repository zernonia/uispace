<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MiniCalendar from '@registry/vue/mini-calendar.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <MiniCalendar :locale="'ja'" @value-change="(e) => log(`Picked ${e.value}`)" />
</template>
