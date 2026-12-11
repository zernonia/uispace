<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Loader from '@registry/vue/loader.vue'
import { LOADER_CYCLE } from '../items'

const variant = ref('bounce-dots')
</script>

<template>
  <div class="demo-scene scene-loaders scene-cycle">
    <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
    <div data-slot="stack">
      <Loader :variant="variant" :size="'lg'" />
      <div data-slot="controls"><button type="button" @click="variant = LOADER_CYCLE[(LOADER_CYCLE.indexOf(variant) + 1) % LOADER_CYCLE.length]">Next style</button></div>
    </div>
  </div>
</template>
