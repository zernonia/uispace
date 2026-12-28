<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoSphere from '@registry/vue/photo-sphere.vue'
import { useLog } from '../../components/vue/log'
import { worldPhotos } from '../items'

const log = useLog()

</script>

<template>
  <PhotoSphere :items="worldPhotos" :label="'Places we went'" @select="(e) => log(e.item.label)" />
</template>
