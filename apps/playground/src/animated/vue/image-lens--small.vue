<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ImageLens from '@registry/vue/image-lens.vue'
import { useLog } from '../../components/vue/log'
import { lensPhoto, lensLarge, lensMap, lensMapLarge } from '../items'

const log = useLog()

</script>

<template>
  <ImageLens :src="lensMap" :large="lensMapLarge" :alt="'City lights from orbit'" :size="110" :zoom="4" @zoom-change="(e) => log(`${e.zoom}× closer`)" />
</template>
