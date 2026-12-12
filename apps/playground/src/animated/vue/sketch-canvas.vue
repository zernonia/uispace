<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SketchCanvas from '@registry/vue/sketch-canvas.vue'
import { sketchDoodle } from '../items'


</script>

<template>
  <div class="demo-scene scene-board">
    <SketchCanvas :strokes="sketchDoodle" />
  </div>
</template>
