<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ScrollBeam from '@registry/vue/scroll-beam.vue'
import { useLog } from '../../components/vue/log'
import { beamStops } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
    <ScrollBeam :stops="beamStops" :label="'From grape to glass'" @reach="(e) => log(`Reached stop ${e.index + 1}`)" />
  </div>
</template>
