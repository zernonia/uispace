<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SignupSteps from '@registry/vue/signup-steps.vue'
import { useLog } from '../../components/vue/log'
import { signupRoles, signupPlans } from '../items'

const log = useLog()

</script>

<template>
  <SignupSteps :title="'Create your account'" :roles="signupRoles" :plans="signupPlans" @complete="(e) => log(`Welcome ${e.name}, ${e.role}, ${e.plan}`)" />
</template>
