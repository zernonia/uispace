<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Typewriter from '@registry/vue/typewriter.vue'
import { phrases } from '../items'


</script>

<template>
  <div class="demo-scene scene-hero">
    <small class="scene-eyebrow">Write it once</small>
    <Typewriter :words="['Design it.', 'Ship it.']" />
  </div>
</template>
