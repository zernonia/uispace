<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import OnboardingWelcome from '@registry/vue/onboarding-welcome.vue'
import { useLog } from '../../components/vue/log'
import { onboardRoles, onboardInterests } from '../items'

const log = useLog()

</script>

<template>
  <OnboardingWelcome :product="'uispace'" :hint="'We’ll tune examples and templates to fit.'" :interests-question="'What are you building?'" :roles="onboardRoles" :interests="onboardInterests" @finish="(e) => log(`${e.role}: ${e.interests.join(', ')}`)" />
</template>
