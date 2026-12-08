<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Alert from '@registry/vue/alert.vue'
import { cycle, alertVariants } from '../items'

const variant = ref('destructive')
</script>

<template>
  <Alert :variant="variant"><span>Your card was declined. Update it to keep Pro.</span><template #title><span>Payment failed</span></template></Alert>
</template>
