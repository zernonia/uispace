<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoPile from '@registry/vue/photo-pile.vue'
import { useLog } from '../../components/vue/log'
import { pilePhotos } from '../items'

const log = useLog()

</script>

<template>
  <PhotoPile :photos="pilePhotos" :label="'Iceland, winter'" @pick="(e) => log(`Picked up ${e.id}`)" />
</template>
