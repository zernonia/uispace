<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ProgressRing from '@registry/vue/progress-ring.vue'

const value = ref(42)
</script>

<template>
  <div data-slot="stack">
    <ProgressRing :value="value" />
    <div data-slot="controls"><button type="button" @click="value = Math.round(Math.random() * 100)">Shuffle</button></div>
  </div>
</template>
