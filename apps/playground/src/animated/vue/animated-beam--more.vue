<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AnimatedBeam from '@registry/vue/animated-beam.vue'
import { beamFrom, beamTo, beamFromMore } from '../items'


</script>

<template>
  <AnimatedBeam :from="beamFromMore" :to="beamTo" :hub="'uispace'" />
</template>
