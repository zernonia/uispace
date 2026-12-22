<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AuthSplit from '@registry/vue/auth-split.vue'
import { useLog } from '../../components/vue/log'
import { ledgerApp, authFace } from '../items'

const log = useLog()

</script>

<template>
  <AuthSplit :brand="'Tally'" :signin-title="'Welcome back'" :signup-title="'Start your free month'" :signup-text="'No card needed.'" :providers="['Google', 'Apple']" :app="ledgerApp" :quote="'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'" :author="'Nadia Okafor'" :byline="'Founder, Juno Ceramics'" :avatar="authFace" @authenticate="(e) => log(`${e.mode}: ${e.email}`)" @provider="(e) => log(`Continue with ${e.provider}`)" />
</template>
