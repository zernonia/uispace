<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DiffViewer from '@registry/vue/diff-viewer.vue'
import { diffBefore, diffAfter } from '../items'


</script>

<template>
  <DiffViewer :original="diffBefore" :changed="diffAfter" :file="'src/spring.ts'" :mode="'split'" />
</template>
