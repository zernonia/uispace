<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Kbd from '@registry/vue/kbd.vue'


</script>

<template>
  <div class="demo-scene scene-keys">
    <p><span>New file</span><span class="scene-kbd">⌘ N</span></p><p><span>Save all</span><span class="scene-kbd">⌘ ⌥ S</span></p><span class="scene-label">Search everything</span>
    <Kbd :keys="['ctrl', 'alt', 'delete']" />
  </div>
</template>
