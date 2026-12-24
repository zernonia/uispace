<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Alert from '@registry/vue/alert.vue'
import { cycle, alertVariants } from '../items'

const variant = ref('info')
</script>

<template>
  <div data-slot="stack">
    <Alert :variant="variant"><span>Kyoto, platform 14 at 09:33. Boarding opens ten minutes before.</span><template #icon><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01M11 12h1v5h1"></path></svg></template><template #title><span>Your train is on time</span></template></Alert>
    <div data-slot="controls"><button type="button" @click="variant = cycle(alertVariants, variant)">Next tone</button></div>
  </div>
</template>
