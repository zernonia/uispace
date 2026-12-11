<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import OnboardingSetup from '@registry/vue/onboarding-setup.vue'
import { useLog } from '../../components/vue/log'
import { onboarding } from '../items'

const log = useLog()

</script>

<template>
  <OnboardingSetup :heading="'Welcome aboard'" :subheading="'A few steps and you are set.'" :tasks="onboarding" @complete="(e) => log(`${e.done} of ${e.total}`)" />
</template>
