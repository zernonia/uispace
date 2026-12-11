<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ZoomPan from '@registry/vue/zoom-pan.vue'


</script>

<template>
  <div class="demo-scene scene-canvas">
    <ZoomPan :controls="true" :max-scale="6"><img class="zoom-pan-demo" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=2000&q=75" alt="Yasaka pagoda above the rooftops of Kyoto" width="2000" height="1333" decoding="async" draggable="false" /></ZoomPan>
  </div>
</template>
