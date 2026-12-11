<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardUptime from '@registry/vue/dashboard-uptime.vue'
import { services, latency } from '../items'


</script>

<template>
  <DashboardUptime :heading="'Status'" :subheading="'Every service, the last ninety days.'" :services="services" :latency="latency" />
</template>
