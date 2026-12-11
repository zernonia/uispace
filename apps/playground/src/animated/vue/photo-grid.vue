<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoGrid from '@registry/vue/photo-grid.vue'
import { useLog } from '../../components/vue/log'
import { zoomImage, photos } from '../items'

const log = useLog()

</script>

<template>
  <PhotoGrid :heading="'Seven days in Morocco'" :subheading="'A photo story.'" :cover="zoomImage" :cover-alt="'A spice stall in the souk'" :photos="photos" :story="'Marrakesh, early morning: the souk before the crowds. Hover the photo to look closer.'" @open="(e) => log(`Opened ${e.id}`)" />
</template>
