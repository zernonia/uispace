<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ProgressRing from '@registry/vue/progress-ring.vue'

const value = ref(100)
</script>

<template>
  <ProgressRing :value="value" />
</template>
