<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DevExplorer from '@registry/vue/dev-explorer.vue'
import { useLog } from '../../components/vue/log'
import { fileNodes, fileContents } from '../items'

const log = useLog()

</script>

<template>
  <DevExplorer :heading="'Browse the source'" :subheading="'Pick a file to read it.'" :files="fileNodes" :contents="fileContents" @select="(e) => log(`Opened ${e.path}`)" />
</template>
