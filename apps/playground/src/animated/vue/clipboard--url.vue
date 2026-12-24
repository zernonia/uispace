<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Clipboard from '@registry/vue/clipboard.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-field">
    <small class="scene-eyebrow">Share</small><b>Send this page to a friend</b>
    <Clipboard :value="'https://uispace.dev'" @copied="(e) => log(`Copied “${e.value}”`)" />
    <p class="scene-hint">Anyone with the link can open it.</p>
  </div>
</template>
