<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Status from '@registry/vue/status.vue'
import { cycle, statuses } from '../items'

const status = ref('online')
</script>

<template>
  <div data-slot="stack">
    <Status :status="status" />
    <div data-slot="controls"><button type="button" @click="status = cycle(statuses, status)">Next state</button></div>
  </div>
</template>
