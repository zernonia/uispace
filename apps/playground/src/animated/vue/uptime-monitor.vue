<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import UptimeMonitor from '@registry/vue/uptime-monitor.vue'
import { useLog } from '../../components/vue/log'
import { edgeRegions } from '../items'

const log = useLog()

</script>

<template>
  <UptimeMonitor :heading="'Edge network status'" :subheading="'Every location, its health and how fast it answers.'" :regions="edgeRegions" @select="(e) => log(`Location: ${e.id}`)" />
</template>
