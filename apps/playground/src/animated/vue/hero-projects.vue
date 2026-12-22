<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroProjects from '@registry/vue/hero-projects.vue'
import { useLog } from '../../components/vue/log'
import { timberProjects } from '../items'

const log = useLog()

</script>

<template>
  <HeroProjects :heading="'Buildings that start with the ground'" :primary="'Start a project'" :note="'The first site walk is on us.'" :projects="timberProjects" @action="(e) => log('Start a project')" @view="(e) => log(`Viewing ${e.id}`)" />
</template>
