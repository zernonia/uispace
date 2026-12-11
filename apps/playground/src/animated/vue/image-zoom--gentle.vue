<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ImageZoom from '@registry/vue/image-zoom.vue'
import { zoomImage } from '../items'


</script>

<template>
  <ImageZoom :src="zoomImage" :alt="'Spices, baskets and dried flowers on a market stall'" :zoom="1.5" />
</template>
