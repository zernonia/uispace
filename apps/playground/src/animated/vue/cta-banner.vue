<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CtaBanner from '@registry/vue/cta-banner.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <CtaBanner :title="'Ship motion you’re proud of'" :subtitle="'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.'" :primary="'Start building'" :secondary="'Talk to us'" @action="(e) => log(`Clicked ${e.action}`)" />
</template>
