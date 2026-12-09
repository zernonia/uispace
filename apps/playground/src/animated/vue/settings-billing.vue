<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsBilling from '@registry/vue/settings-billing.vue'
import { useLog } from '../../components/vue/log'
import { billingPlans, invoices } from '../items'

const log = useLog()

</script>

<template>
  <SettingsBilling :plans="billingPlans" :plan="'pro'" :card="{ brand: 'Visa', last4: '4417', expires: '08/28' }" :invoices="invoices" :renews="'Jan 9, 2027'" @change-plan="(e) => log(`Switched to ${e.id}`)" @download="(e) => log(`Downloading ${e.id}`)" />
</template>
