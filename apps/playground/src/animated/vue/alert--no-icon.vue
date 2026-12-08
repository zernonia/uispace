<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Alert from '@registry/vue/alert.vue'
import { cycle, alertVariants } from '../items'

const variant = ref('success')
</script>

<template>
  <Alert :variant="variant"><span>Your changes are live.</span><template #title><span>Saved</span></template></Alert>
</template>
