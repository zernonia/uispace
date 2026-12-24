<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Magnetic from '@registry/vue/magnetic.vue'


</script>

<template>
  <div class="demo-scene scene-canvas scene-photo">
    <p class="scene-hint">Move the pointer close: the button leans toward it</p>
    <Magnetic :strength="0.15"><button type="button" data-slot="button" data-variant="solid">Hover near me</button></Magnetic>
  </div>
</template>
