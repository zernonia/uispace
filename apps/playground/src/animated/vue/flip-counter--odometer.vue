<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import FlipCounter from '@registry/vue/flip-counter.vue'

const raised = ref(48213)
</script>

<template>
  <div class="demo-scene scene-flips">
    <span class="scene-who"><b>Halden II</b><small>Kilometres since she was built</small></span>
    <div data-slot="stack">
      <FlipCounter :value="raised" :label="'Kilometres'" :trailing="'km'" :digits="6" :separator="''" />
      <div data-slot="controls"><button type="button" @click="raised = raised + 9">A crossing</button><button type="button" @click="raised = raised + 1840">A season</button><button type="button" @click="raised = raised - 9">Back a trip</button></div>
    </div>
  </div>
</template>
