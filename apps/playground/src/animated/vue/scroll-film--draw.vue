<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ScrollFilm from '@registry/vue/scroll-film.vue'
import { lensFrames, lensCaptions, paintEvening, eveningCaptions } from '../items'


</script>

<template>
  <div class="demo-scene scene-scroll scene-film" role="region" aria-label="Scroll here" tabindex="0">
    <ScrollFilm :captions="eveningCaptions" :screens="4" :label="'The sun setting over a harbour town'" :draw="paintEvening" />
  </div>
</template>
