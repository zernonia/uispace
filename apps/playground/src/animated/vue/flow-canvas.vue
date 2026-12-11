<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FlowCanvas from '@registry/vue/flow-canvas.vue'
import { flowNodes, flowEdges } from '../items'


</script>

<template>
  <div class="demo-scene scene-flow">
    <FlowCanvas :nodes="flowNodes" :edges="flowEdges" :fit-view="true" :minimap="true" :controls="true" />
  </div>
</template>
