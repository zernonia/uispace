<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesTabs from '@registry/vue/features-tabs.vue'
import { featureTabs } from '../items'


</script>

<template>
  <FeaturesTabs :title="'One library, every surface'" :subtitle="'Pick a tab or let it play.'" :items="featureTabs" />
</template>
