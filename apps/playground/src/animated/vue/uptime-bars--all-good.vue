<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import UptimeBars from '@registry/vue/uptime-bars.vue'
import { services, servicesGood } from '../items'


</script>

<template>
  <UptimeBars :services="servicesGood" />
</template>
