<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoSphere from '@registry/vue/photo-sphere.vue'
import { useLog } from '../../components/vue/log'
import { worldPhotos, crewSphere } from '../items'

const log = useLog()

</script>

<template>
  <PhotoSphere :items="crewSphere" :label="'The crew'" :spin="-9" @select="(e) => log(e.item.label)" />
</template>
