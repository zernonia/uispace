<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ColorStudio from '@registry/vue/color-studio.vue'
import { useLog } from '../../components/vue/log'
import { studioColors } from '../items'

const log = useLog()

</script>

<template>
  <ColorStudio :heading="'Colour studio'" :subheading="'Bloom, shade, keep.'" :colors="studioColors" @add="(e) => log(`Added ${e.value}`)" />
</template>
