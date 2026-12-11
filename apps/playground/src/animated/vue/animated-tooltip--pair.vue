<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AnimatedTooltip from '@registry/vue/animated-tooltip.vue'
import { tooltipPeople } from '../items'


</script>

<template>
  <AnimatedTooltip :items="tooltipPeople.slice(0, 2)" />
</template>
