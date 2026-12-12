<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import QuakeWatch from '@registry/vue/quake-watch.vue'
import { useLog } from '../../components/vue/log'
import { quakes } from '../items'

const log = useLog()

</script>

<template>
  <QuakeWatch :heading="'Earthquakes this month'" :subheading="'Magnitude 4.5 and up, along the plate edges.'" :points="quakes" @filter="(e) => log(`Magnitude ${e.minimum}+`)" />
</template>
