<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardContributions from '@registry/vue/dashboard-contributions.vue'
import { activity, languages } from '../items'


</script>

<template>
  <DashboardContributions :heading="'Contributions'" :subheading="'Every day you shipped something.'" :days="activity" :languages="languages" />
</template>
