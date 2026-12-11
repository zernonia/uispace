<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ProjectTeam from '@registry/vue/project-team.vue'
import { projects, tooltipPeople } from '../items'


</script>

<template>
  <ProjectTeam :heading="'Made by people'" :subheading="'Hover the work, hover the faces.'" :projects="projects" :people="tooltipPeople" :note="'A small studio. We design, build and ship the motion ourselves.'" />
</template>
