<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import FlipCounter from '@registry/vue/flip-counter.vue'

const raised = ref(18460)
</script>

<template>
  <div class="demo-scene scene-flips">
    <span class="scene-who"><b>For the new lifeboat</b><small>Raised so far, by 312 people</small></span>
    <div data-slot="stack">
      <FlipCounter :value="raised" :from="16900" :leading="'€'" :label="'Raised so far'" />
      <div data-slot="controls"><button type="button" @click="raised = raised + 5">Give €5</button><button type="button" @click="raised = raised + 250">Give €250</button><button type="button" @click="raised = 18460">Start again</button></div>
    </div>
  </div>
</template>
