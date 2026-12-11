<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeaturesLimelight from '@registry/vue/features-limelight.vue'
import { useLog } from '../../components/vue/log'
import { limelightFeatures } from '../items'

const log = useLog()

</script>

<template>
  <FeaturesLimelight :heading="'Everything in one place'" :subheading="'Pick a part of the app.'" :features="limelightFeatures" @change="(e) => log(`Feature ${e.id}`)" />
</template>
