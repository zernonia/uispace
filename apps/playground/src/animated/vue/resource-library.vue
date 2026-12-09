<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ResourceLibrary from '@registry/vue/resource-library.vue'
import { useLog } from '../../components/vue/log'
import { resources } from '../items'

const log = useLog()

</script>

<template>
  <ResourceLibrary :heading="'Learn motion, one piece at a time'" :subheading="'Guides, recorded workshops and starter templates from the team.'" :resources="resources" @open="(e) => log(`Opened ${e.id}`)" />
</template>
