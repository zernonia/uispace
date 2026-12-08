<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesSteps from '@registry/vue/features-steps.vue'
import { howSteps } from '../items'


</script>

<template>
  <FeaturesSteps :title="'From install to shipped in three steps'" :subtitle="'No config files, no build plugins.'" :items="howSteps" />
</template>
