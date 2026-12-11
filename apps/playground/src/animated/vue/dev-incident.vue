<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DevIncident from '@registry/vue/dev-incident.vue'
import { useLog } from '../../components/vue/log'
import { incidentSteps, incidentLines, incidentResponders, incidentUpdates } from '../items'

const log = useLog()

</script>

<template>
  <DevIncident :heading="'Incident'" :subheading="'Investigating since 09:12.'" :title="'Elevated API errors in eu-west'" :steps="incidentSteps" :current="1" :lines="incidentLines" :responders="incidentResponders" :updates="incidentUpdates" @resolve="(e) => log(`Resolved: ${e.title}`)" />
</template>
