<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ChangelogTimeline from '@registry/vue/changelog-timeline.vue'
import { releases } from '../items'


</script>

<template>
  <ChangelogTimeline :title="'Changelog'" :subtitle="'New components, fixes and improvements, every week.'" :items="releases" />
</template>
