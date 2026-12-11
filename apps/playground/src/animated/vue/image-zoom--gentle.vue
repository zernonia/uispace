<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ImageZoom from '@registry/vue/image-zoom.vue'
import { zoomImage } from '../items'


</script>

<template>
  <ImageZoom :src="zoomImage" :alt="'A gradient poster with fine print'" :zoom="1.5" />
</template>
