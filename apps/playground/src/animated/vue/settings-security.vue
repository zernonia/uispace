<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsSecurity from '@registry/vue/settings-security.vue'
import { useLog } from '../../components/vue/log'
import { securityGroups, demoSecret } from '../items'

const log = useLog()

</script>

<template>
  <SettingsSecurity :heading="'Security'" :subheading="'Keep the account yours.'" :groups="securityGroups" :issuer="'uispace'" :account="'ada@northwind.io'" :secret="demoSecret" @save="(e) => log(`Saved (score ${e.score})`)" />
</template>
