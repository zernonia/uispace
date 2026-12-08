<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import LoginCard from '@registry/vue/login-card.vue'
import { useLog } from '../../components/vue/log'
import { loginProviders } from '../items'

const log = useLog()

</script>

<template>
  <LoginCard :providers="loginProviders" @login="(e) => log(`Signing in ${e.email}`)" @provider="(e) => log(`Continue with ${e.provider}`)" />
</template>
