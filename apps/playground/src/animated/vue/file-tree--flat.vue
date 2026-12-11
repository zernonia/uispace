<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FileTree from '@registry/vue/file-tree.vue'
import { useLog } from '../../components/vue/log'
import { fileNodes } from '../items'

const log = useLog()

</script>

<template>
  <FileTree :items="fileNodes.slice(2)" @select="(e) => log(`Opened ${e.path}`)" />
</template>
