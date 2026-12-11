<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ColorPalette from '@registry/vue/color-palette.vue'
import { useLog } from '../../components/vue/log'
import { palette, paletteGraphite } from '../items'

const log = useLog()

</script>

<template>
  <ColorPalette :colors="paletteGraphite" :heading="'Graphite'" @copy="(e) => log(`Copied ${e.value}`)" />
</template>
