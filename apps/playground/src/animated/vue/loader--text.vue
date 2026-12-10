<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Loader from '@registry/vue/loader.vue'
import { LOADER_CYCLE } from '../items'

const variant = ref('text-shimmer')
</script>

<template>
  <div class="demo-scene scene-loaders scene-cycle">
    <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
    <Loader :variant="variant" :text="'Thinking it through'" />
  </div>
</template>
