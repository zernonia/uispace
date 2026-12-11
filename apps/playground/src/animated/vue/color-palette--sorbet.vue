<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ColorPalette from '@registry/vue/color-palette.vue'
import { useLog } from '../../components/vue/log'
import { palette, paletteSorbet } from '../items'

const log = useLog()

</script>

<template>
  <ColorPalette :colors="paletteSorbet" :heading="'Sorbet'" @copy="(e) => log(`Copied ${e.value}`)" />
</template>
