<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TeamGrid from '@registry/vue/team-grid.vue'
import { teamMembers } from '../items'


</script>

<template>
  <TeamGrid :title="'Meet the team'" :subtitle="'A small team that sweats the details.'" :members="teamMembers" />
</template>
