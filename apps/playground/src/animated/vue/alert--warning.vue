<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Alert from '@registry/vue/alert.vue'
import { cycle, alertVariants } from '../items'

const variant = ref('warning')
</script>

<template>
  <Alert :variant="variant"><span>Update it before 1 January to keep Pro.</span><template #title><span>Card expires soon</span></template></Alert>
</template>
