<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Spinner from '@registry/vue/spinner.vue'

const size = ref('md')
</script>

<template>
  <div class="demo-scene scene-deploy">
    <span class="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
    <div data-slot="stack">
      <Spinner :size="size" />
      <div data-slot="controls"><button type="button" @click="size = size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm'">Size</button></div>
    </div>
  </div>
</template>
