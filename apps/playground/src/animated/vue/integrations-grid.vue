<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import IntegrationsGrid from '@registry/vue/integrations-grid.vue'
import { useLog } from '../../components/vue/log'
import { integrations } from '../items'

const log = useLog()

</script>

<template>
  <IntegrationsGrid :title="'Works with your stack'" :subtitle="'Connect the tools your team already uses.'" :items="integrations" @connect="(e) => log(`${e.connected ? 'Connected' : 'Disconnected'} ${e.id}`)" />
</template>
