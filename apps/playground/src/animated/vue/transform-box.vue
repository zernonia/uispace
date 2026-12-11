<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TransformBox from '@registry/vue/transform-box.vue'
import { boardItems } from '../items'


</script>

<template>
  <div class="demo-scene scene-canvas">
    <TransformBox :items="boardItems" />
  </div>
</template>
