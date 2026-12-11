<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Clipboard from '@registry/vue/clipboard.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-field">
    <small class="scene-eyebrow">Install</small><b>Add uiverse to a React app</b>
    <Clipboard :value="'https://uiverse.zernonia.workers.dev'" @copied="(e) => log(`Copied “${e.value}”`)" />
    <p class="scene-hint">Then import the theme once in your entry file.</p>
  </div>
</template>
