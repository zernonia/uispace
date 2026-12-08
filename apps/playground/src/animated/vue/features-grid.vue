<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesGrid from '@registry/vue/features-grid.vue'
import { featureList } from '../items'


</script>

<template>
  <FeaturesGrid :title="'Everything moves the way it should'" :subtitle="'Springs, gestures and physics, shared across every framework.'" :items="featureList" />
</template>
