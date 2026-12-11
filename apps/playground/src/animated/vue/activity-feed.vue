<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ActivityFeed from '@registry/vue/activity-feed.vue'
import { useLog } from '../../components/vue/log'
import { feedItems } from '../items'

const log = useLog()

</script>

<template>
  <ActivityFeed :heading="'What’s happening'" :subheading="'Across your workspace.'" :items="feedItems" @more="(e) => log(`Showing ${e.shown}`)" />
</template>
