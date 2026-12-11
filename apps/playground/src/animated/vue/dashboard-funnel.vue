<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardFunnel from '@registry/vue/dashboard-funnel.vue'
import { signupFunnel, signupSources } from '../items'


</script>

<template>
  <DashboardFunnel :heading="'From visit to paid'" :subheading="'Where people come from, and where they leave.'" :steps="signupFunnel" :sources="signupSources" />
</template>
