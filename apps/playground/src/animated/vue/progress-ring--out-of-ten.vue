<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ProgressRing from '@registry/vue/progress-ring.vue'

const value = ref(7)
</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
    <ProgressRing :value="value" :max="10" />
  </div>
</template>
