<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PasswordStrength from '@registry/vue/password-strength.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <PasswordStrength :min-length="12" :label="'New password'" @score="(e) => log(e.strong ? 'Strong password' : `Score ${e.score} of 4`)" />
</template>
