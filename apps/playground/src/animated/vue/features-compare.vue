<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesCompare from '@registry/vue/features-compare.vue'
import { compareFeatures } from '../items'


</script>

<template>
  <FeaturesCompare :heading="'Why teams switch'" :subheading="'The same components, minus the glue code.'" :us="'uispace'" :them="'A typical kit'" :rows="compareFeatures" />
</template>
