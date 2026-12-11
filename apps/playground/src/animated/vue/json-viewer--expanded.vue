<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import JsonViewer from '@registry/vue/json-viewer.vue'
import { jsonSample } from '../items'


</script>

<template>
  <JsonViewer :data="jsonSample" :expand="5" :label="'response'" />
</template>
