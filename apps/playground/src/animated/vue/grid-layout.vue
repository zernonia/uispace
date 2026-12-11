<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import GridLayout from '@registry/vue/grid-layout.vue'
import { gridTiles } from '../items'


</script>

<template>
  <div class="demo-scene scene-canvas">
    <GridLayout :items="gridTiles" :cols="6" :row-height="76" />
  </div>
</template>
