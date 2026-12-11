<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import IntegrationHub from '@registry/vue/integration-hub.vue'
import { useLog } from '../../components/vue/log'
import { hubIntegrations, beamTo } from '../items'

const log = useLog()

</script>

<template>
  <IntegrationHub :heading="'Connect your stack'" :subheading="'Switch one on to see it flow.'" :integrations="hubIntegrations" :hub="'uiverse'" :outputs="beamTo" @toggle="(e) => log(`${e.id}: ${e.on}`)" />
</template>
