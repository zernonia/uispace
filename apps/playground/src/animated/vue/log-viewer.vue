<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import LogViewer from '@registry/vue/log-viewer.vue'
import { logLines, moreLog } from '../items'

const lines = ref(logLines)
</script>

<template>
  <div data-slot="stack">
    <LogViewer :lines="lines" :heading="'build · uispace-site'" />
    <div data-slot="controls"><button type="button" @click="lines = moreLog(lines)">Stream a line</button></div>
  </div>
</template>
