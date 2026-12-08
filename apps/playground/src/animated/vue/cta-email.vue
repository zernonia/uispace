<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CtaEmail from '@registry/vue/cta-email.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <CtaEmail :title="'Be first to try uiverse Pro'" :subtitle="'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'" @subscribe="(e) => log(`Subscribed ${e.email}`)" />
</template>
