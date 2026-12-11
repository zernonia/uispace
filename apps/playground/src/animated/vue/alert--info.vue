<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Alert from '@registry/vue/alert.vue'
import { cycle, alertVariants } from '../items'

const variant = ref('info')
</script>

<template>
  <Alert :variant="variant"><span>Maintenance is planned for Sunday at 02:00 UTC.</span><template #title><span>Heads up</span></template></Alert>
</template>
