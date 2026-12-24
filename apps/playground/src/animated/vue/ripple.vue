<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Ripple from '@registry/vue/ripple.vue'


</script>

<template>
  <div class="demo-scene scene-deploy">
    <span class="scene-who"><b>Hold to confirm</b><small>Deletes 14 archived projects</small></span>
    <Ripple><button type="button" data-slot="button" data-variant="destructive">Press and hold</button></Ripple>
  </div>
</template>
