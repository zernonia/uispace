<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TeamMembers from '@registry/vue/team-members.vue'
import { teamPeople } from '../items'


</script>

<template>
  <TeamMembers :heading="'The people behind the motion'" :subheading="'Tap a card to meet them.'" :people="teamPeople" />
</template>
