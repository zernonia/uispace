<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import OnboardingChecklist from '@registry/vue/onboarding-checklist.vue'
import { useLog } from '../../components/vue/log'
import { onboarding, onboardingFresh } from '../items'

const log = useLog()

</script>

<template>
  <OnboardingChecklist :tasks="onboardingFresh" :heading="'Welcome aboard'" @complete="(e) => log(`Completed ${e.id}`)" />
</template>
