<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CareersList from '@registry/vue/careers-list.vue'
import { useLog } from '../../components/vue/log'
import { jobs } from '../items'

const log = useLog()

</script>

<template>
  <CareersList :heading="'Build the motion layer of the web'" :subheading="'We are a small, remote-first team. Every role ships to production in the first week.'" :jobs="jobs" @apply="(e) => log(`Apply: ${e.id}`)" />
</template>
