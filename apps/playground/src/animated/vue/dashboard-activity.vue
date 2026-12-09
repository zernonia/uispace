<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DashboardActivity from '@registry/vue/dashboard-activity.vue'
import { activityFeed, incomingActivity } from '../items'


</script>

<template>
  <DashboardActivity :items="activityFeed" :incoming="incomingActivity" />
</template>
