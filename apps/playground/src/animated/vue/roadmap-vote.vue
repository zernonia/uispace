<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RoadmapVote from '@registry/vue/roadmap-vote.vue'
import { useLog } from '../../components/vue/log'
import { roadmapItems, stepsList } from '../items'

const log = useLog()

</script>

<template>
  <RoadmapVote :heading="'What should we build next?'" :subheading="'Put it in your order.'" :items="roadmapItems" :stages="stepsList" :stage="1" @reorder="(e) => log(`Order: ${e.ids.join(', ')}`)" />
</template>
