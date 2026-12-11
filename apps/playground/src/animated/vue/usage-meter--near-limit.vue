<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import UsageMeter from '@registry/vue/usage-meter.vue'
import { useLog } from '../../components/vue/log'
import { usage, usageHigh } from '../items'

const log = useLog()

</script>

<template>
  <UsageMeter :items="usageHigh" :plan="'Free plan'" :resets="'Resets in 2 days'" @upgrade="(e) => log('Upgrade clicked')" />
</template>
