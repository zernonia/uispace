<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Sources from '@registry/vue/sources.vue'
import { sourceLinks } from '../items'


</script>

<template>
  <div class="demo-scene scene-answer">
    <p class="scene-text"><b>UI SDK</b> gives every framework the same accessible parts; uiverse adds a theme and motion on top, generated for six frameworks from one spec.</p>
    <Sources :items="sourceLinks" :open="true" />
  </div>
</template>
