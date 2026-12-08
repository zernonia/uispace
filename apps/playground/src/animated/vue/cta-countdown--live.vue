<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CtaCountdown from '@registry/vue/cta-countdown.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <CtaCountdown :title="'uiverse Pro 2.0 launches soon'" :subtitle="'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.'" :until="'2026-01-01'" :button="'See what’s new'" @action="(e) => log(e.live ? 'Open the launch' : 'Reminder set')" />
</template>
