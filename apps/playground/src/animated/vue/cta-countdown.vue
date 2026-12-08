<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CtaCountdown from '@registry/vue/cta-countdown.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <CtaCountdown :title="'uiverse Pro 2.0 launches soon'" :subtitle="'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.'" :until="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" @action="(e) => log(e.live ? 'Open the launch' : 'Reminder set')" />
</template>
