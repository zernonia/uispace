<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TeamSkills from '@registry/vue/team-skills.vue'
import { useLog } from '../../components/vue/log'
import { skillPeople, skillNames } from '../items'

const log = useLog()

</script>

<template>
  <TeamSkills :heading="'What the team is good at'" :subheading="'Pick someone to compare them with the average.'" :people="skillPeople" :skills="skillNames" @pick="(e) => log(`Picked ${e.id}`)" />
</template>
