<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ApiExplorer from '@registry/vue/api-explorer.vue'
import { useLog } from '../../components/vue/log'
import { endpoints } from '../items'

const log = useLog()

</script>

<template>
  <ApiExplorer :heading="'Try the API'" :subheading="'Real requests, fake data.'" :endpoints="endpoints" @send="(e) => log(`Sent ${e.id}`)" />
</template>
