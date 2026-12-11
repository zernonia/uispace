<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoCropper from '@registry/vue/photo-cropper.vue'
import { useLog } from '../../components/vue/log'
import { cropAspects } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-canvas">
    <PhotoCropper :image="'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1600&q=75'" :alt="'Mount Fuji behind the Chureito pagoda'" :aspect="4 / 3" :aspects="cropAspects" @crop-change="(e) => log(`Crop ${e.pixels.width} × ${e.pixels.height} at ${e.pixels.x}, ${e.pixels.y}`)" />
  </div>
</template>
