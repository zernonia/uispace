<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AnimatedBeam from '@registry/vue/animated-beam.vue'
import { beamFrom, beamTo } from '../items'


</script>

<template>
  <AnimatedBeam :from="beamFrom.slice(0, 1)" :to="beamTo" :hub="'core'" />
</template>
