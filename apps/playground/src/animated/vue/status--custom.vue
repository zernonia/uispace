<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Status from '@registry/vue/status.vue'
import { cycle, statuses } from '../items'

const status = ref('degraded')
</script>

<template>
  <Status :status="status" :label="'Slow API responses'" />
</template>
