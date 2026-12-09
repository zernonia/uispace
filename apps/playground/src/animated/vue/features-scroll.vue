<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesScroll from '@registry/vue/features-scroll.vue'
import { scrollFeatures } from '../items'


</script>

<template>
  <FeaturesScroll :heading="'From sketch to shipped in one afternoon'" :subheading="'Scroll through how a component goes from an idea to six frameworks.'" :items="scrollFeatures" />
</template>
