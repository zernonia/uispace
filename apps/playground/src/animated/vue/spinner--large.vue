<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Spinner from '@registry/vue/spinner.vue'

const size = ref('lg')
</script>

<template>
  <div class="demo-scene scene-deploy">
    <span class="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
    <Spinner :size="size" />
  </div>
</template>
