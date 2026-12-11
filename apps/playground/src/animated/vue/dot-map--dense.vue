<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import DotMap from '@registry/vue/dot-map.vue'
import { worldLand, liveVisitors, visit, wholeNumber } from '../items'

const points = ref(liveVisitors)
</script>

<template>
  <div class="demo-scene scene-map scene-map-wide">
    <div data-slot="stack">
      <DotMap :geo="worldLand" :points="points" :label="'Visitors right now'" :format="wholeNumber" :spacing="6" :top="3" />
      <div data-slot="controls"><button type="button" @click="points = visit(points)">New visitor</button></div>
    </div>
  </div>
</template>
