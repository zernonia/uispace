<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Steps from '@registry/vue/steps.vue'
import { stepsList } from '../items'

const current = ref(1)
</script>

<template>
  <div class="demo-scene scene-steps">
    <span class="scene-who"><b>Set up your account</b><small>About two minutes left</small></span>
    <div data-slot="stack">
      <Steps :items="stepsList.slice(0, 3)" :current="current" />
      <div data-slot="controls"><button type="button" @click="current = Math.max(0, current - 1)">Back</button><button type="button" @click="current = Math.min(2, current + 1)">Next</button></div>
    </div>
  </div>
</template>
