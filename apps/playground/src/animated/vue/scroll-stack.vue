<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ScrollStack from '@registry/vue/scroll-stack.vue'
import { stackCards } from '../items'


</script>

<template>
  <div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
    <ScrollStack :items="stackCards" :label="'A day in Kyoto'" />
  </div>
</template>
