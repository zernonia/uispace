<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesList from '@registry/vue/features-list.vue'
import { useLog } from '../../components/vue/log'
import { listFeatures } from '../items'

const log = useLog()

</script>

<template>
  <FeaturesList :heading="'Everything a component needs, nothing it doesn’t'" :subheading="'Behaviour lives in one core; each framework gets a thin adapter that only mounts and updates.'" :eyebrow="'Under the hood'" :items="listFeatures" :button="'Read the architecture'" @action="(e) => log('Architecture')" />
</template>
