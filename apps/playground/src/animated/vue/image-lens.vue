<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ImageLens from '@registry/vue/image-lens.vue'
import { useLog } from '../../components/vue/log'
import { lensPhoto, lensLarge } from '../items'

const log = useLog()

</script>

<template>
  <ImageLens :src="lensPhoto" :large="lensLarge" :alt="'A pair of red running shoes'" @zoom-change="(e) => log(`${e.zoom}× closer`)" />
</template>
